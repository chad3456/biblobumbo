/* Chaal: content. Every critic here is invented. Facts are kept short and hedged where history is argued over. */
window.CHAAL = (function () {
  'use strict';
  const CRITICS = {
    nani: { name: 'Nani', emoji: '👵', color: '#c9372c', bio: 'Undefeated since 1971. Plays with tamarind seeds, wins with silence.', loves: 'old games, no electricity, beating grandchildren' },
    sharma: { name: 'Sharma Uncle', emoji: '🧔', color: '#2f6fd1', bio: 'Self-appointed referee. Owns no whistle. Uses one anyway.', loves: 'rules, more rules, being right about rules' },
    pinky: { name: 'Pinky Didi', emoji: '💅', color: '#d23f8a', bio: 'Ludo assassin. Has never once said "just a friendly game".', loves: 'captures, tears, rematches she also wins' },
    bunty: { name: 'Bunty Bhai', emoji: '😎', color: '#e8902a', bio: 'Hostel champion. Available 3 AM to 5 AM, exam season only.', loves: 'chaos, snacks, games that fit on a mattress' },
    iyer: { name: 'Professor Iyer', emoji: '🧐', color: '#2f9e5b', bio: 'Will tell you the ancient name. Then again, slower.', loves: 'history, footnotes, correcting your pronunciation' },
    dev: { name: 'Disrupt Dev', emoji: '🚀', color: '#7a4bd1', bio: 'Startup founder. Sees every board as a marketplace.', loves: 'strategy, scale, saying "synergy" at weddings' }
  };
  const CATS = [
    { id: 'enders', name: 'Friendship Enders', emoji: '💔', line: 'Leave with fewer cousins than you came with.' },
    { id: 'nani', name: 'Nani Will Destroy You', emoji: '👵', line: 'She has practised since before your parents met.' },
    { id: 'powercut', name: 'Power-Cut Proof', emoji: '🕯️', line: 'No plug, no Wi-Fi. Just a lantern and spite.' },
    { id: 'berth', name: 'Sleeper-Class Approved', emoji: '🚆', line: 'Fits on a berth. Survives the chai-wala.' },
    { id: 'royal', name: 'Emperors Played This', emoji: '👑', line: 'History\'s most expensive procrastination.' },
    { id: 'lawyer', name: 'Rules-Lawyer Bait', emoji: '⚖️', line: 'Bring a referee. Or a lawyer. Or Sharma Uncle.' },
    { id: 'hostel', name: '3 AM Hostel Energy', emoji: '🌙', line: 'Best played the night before the exam.' },
    { id: 'brain', name: 'Brain Melters', emoji: '🧠', line: 'You will think. It will hurt. You will ask for more.' },
    { id: 'sangeet', name: 'Shaadi Filler', emoji: '💃', line: 'For the six hours between the mehendi and the food.' }
  ];
  const REGIONS = [
    { id: 'north', hi: 'उत्तर', en: 'NORTH' }, { id: 'west', hi: 'पश्चिम', en: 'WEST' }, { id: 'everywhere', hi: 'सर्वत्र', en: 'EVERYWHERE' },
    { id: 'east', hi: 'पूर्व', en: 'EAST' }, { id: 'south', hi: 'दक्षिण', en: 'SOUTH' }
  ];
  const DRAMA = ['Monk mode', 'Polite cousins', 'Mild sulking', 'Someone leaves the room', 'WhatsApp group renamed', 'Property dispute'];
  const STATS = [['damage', 'Friendship damage', '💔'], ['nani', 'Nani advantage', '👵'], ['chai', 'Chai required', '☕'], ['rules', 'Rule fights per hour', '⚖️']];

  const G = (o) => o;
  const GAMES = [
    G({ id: 'moksha', name: 'Moksha Patam', local: 'मोक्ष पटम', aka: 'Snakes & Ladders, Gyan Chaupar', regions: ['everywhere', 'north'], cats: ['powercut', 'berth', 'sangeet'], players: [2, 6], mins: 20,
      stats: { damage: 3, nani: 1, chai: 1, rules: 1 }, hint: 'Roll the die. Climb virtues, slide down vices. You play red; Nani plays blue.',
      facts: ['Snakes and ladders grew out of Indian games like Gyan Chaupar and Moksha Patam, where ladders were virtues and snakes were vices.', 'The idea was simple and a little ruthless: you cannot plan your way to liberation, you can only behave and hope.', 'It travelled to Britain in the colonial era and lost most of its sermons on the way.'],
      recs: [['nani', 9, 'Teaches children that greed sends you to square 21. Cheaper than a sermon.'], ['pinky', 4, 'No skill, no captures, no tears. What is the point.'], ['dev', 6, 'Zero player agency. Excellent for onboarding investors.']],
      banter: [['pinky', 'This is a dice-rolling simulator with reptiles.'], ['nani', 'It is a moral education, beta. You landed on Greed three times.'], ['pinky', 'The die is biased.'], ['iyer', 'Technically the die is the only honest thing in this game.'], ['bunty', 'I once climbed the Generosity ladder and immediately got bitten by Pride. Very realistic.']] }),
    G({ id: 'ludo', name: 'Ludo', local: 'लूडो', aka: 'the one that ruins Diwali', regions: ['everywhere'], cats: ['enders', 'berth', 'sangeet', 'hostel'], players: [2, 4], mins: 45,
      stats: { damage: 5, nani: 3, chai: 2, rules: 3 }, hint: 'Roll a six to come out. Land on someone to send them home. You are red.',
      facts: ['Ludo is a simplified cousin of Pachisi, patented in England in the late nineteenth century.', 'Star squares and starting squares are safe in most house rules. Most house rules are also contested.', 'It became the default family game of lockdown, which explains a lot about lockdown.'],
      recs: [['pinky', 10, 'Every capture is a gift I give myself.'], ['sharma', 7, 'Rolling three sixes cancels your turn. Write it down. Laminate it.'], ['nani', 8, 'Pinky cries when I cut her. I play for that alone.']],
      banter: [['pinky', 'I would like to formally apologise for nothing.'], ['bunty', 'You cut me four times in one game.'], ['pinky', 'Five. You missed one while you were crying.'], ['sharma', 'Three sixes in a row and the turn is void. Rule.'], ['pinky', 'Rule according to who?'], ['sharma', 'According to me, standing here, in 1994.']] }),
    G({ id: 'pachisi', name: 'Pachisi & Chaupar', local: 'पच्चीसी', aka: 'the royal ancestor of Ludo', regions: ['north', 'west'], cats: ['royal', 'enders', 'powercut', 'nani'], players: [2, 4], mins: 120,
      stats: { damage: 4, nani: 4, chai: 3, rules: 4 }, hint: 'Throw six cowries and count the mouths facing up. None up is pachchis, twenty-five. You need a grace throw (6, 10 or 25) to enter.',
      facts: ['Pachisi takes its name from pachchis, twenty-five, the best throw of the cowries.', 'It is played on a cross-shaped cloth board; Chaupar is its close cousin played with long dice.', 'Akbar is said to have played it on a giant courtyard board at Fatehpur Sikri with people as the pieces. Historians enjoy arguing about that.'],
      recs: [['iyer', 10, 'An emperor used humans as pawns. Finally, a game with production values.'], ['nani', 9, 'Two hours, cowries, a cloth board and no mercy. Perfect.'], ['bunty', 5, 'Too long. My chai went cold twice.']],
      banter: [['iyer', 'Akbar played this with real people as pieces.'], ['bunty', 'So did my parents, at my cousin\'s wedding, with the seating plan.'], ['pinky', 'Can I capture an emperor?'], ['iyer', 'Historically inadvisable.'], ['pinky', 'Historically, I don\'t care.']] }),
    G({ id: 'carrom', name: 'Carrom', local: 'कैरम', aka: 'the boric powder sport', regions: ['everywhere', 'east'], cats: ['lawyer', 'sangeet', 'hostel', 'powercut'], players: [2, 4], mins: 30,
      stats: { damage: 3, nani: 3, chai: 3, rules: 5 }, hint: 'Drag back from the striker and let go to flick it. Tap the baseline to slide the striker sideways.',
      facts: ['Where carrom began is argued about; South Asia has loved it longest and loudest.', 'Pocket the red queen and you must "cover" it with one of your own coins straight after, or it goes back.', 'Every Indian colony has one uncle who keeps the board, the powder and the final word.'],
      recs: [['sharma', 10, 'Thumb shots are a crime. I will be submitting evidence.'], ['bunty', 8, 'Best sport you can play in a hostel corridor at 2 AM.'], ['dev', 7, 'Clear physics, measurable outcomes. I would invest.']],
      banter: [['bunty', 'I used my thumb.'], ['sharma', 'Then you have chosen violence.'], ['bunty', 'It was a really good thumb shot.'], ['sharma', 'Lawyers have gone to prison for less.'], ['nani', 'Both of you move. I am covering the queen.']] }),
    G({ id: 'pallanguzhi', name: 'Pallanguzhi', local: 'பல்லாங்குழி', aka: 'Ali Guli Mane in Karnataka', regions: ['south'], cats: ['nani', 'powercut', 'brain', 'berth'], players: [2, 2], mins: 20,
      stats: { damage: 2, nani: 5, chai: 2, rules: 2 }, hint: 'Pick one of your pits (bottom row). Seeds are sown one by one; when you run out, lift the next pit and keep going. An empty pit means you capture the one beyond it.',
      facts: ['A mancala game from Tamil Nadu and Kerala, played on a long wooden board of fourteen pits.', 'Seeds are traditionally cowries or tamarind seeds, which is why every grandmother has a jar of them.', 'Karnataka plays a close relative called Ali Guli Mane. The grandmothers there are equally dangerous.'],
      recs: [['nani', 10, 'I have been sowing these seeds since your grandfather had hair.'], ['iyer', 9, 'Counting, planning and patience. Mathematics in a wooden boat.'], ['pinky', 7, 'You can capture. I respect anything where I can capture.']],
      banter: [['bunty', 'How is Nani so fast at this?'], ['nani', 'Fifty years of practice and zero screen time.'], ['dev', 'This is basically a distributed ledger.'], ['nani', 'It is a board with holes, Dev.'], ['dev', 'Exactly. Decentralised holes.']] }),
    G({ id: 'aadupuli', name: 'Aadu Puli Attam', local: 'ஆடு புலி ஆட்டம்', aka: 'the goats and tigers game', regions: ['south'], cats: ['nani', 'brain', 'powercut'], players: [2, 2], mins: 25,
      stats: { damage: 2, nani: 4, chai: 2, rules: 2 }, hint: 'You are the goats. Place goats on empty points, then move them. Tigers capture by jumping over a goat to an empty point. Trap the tigers before they eat too many.',
      facts: ['A hunt game from Tamil Nadu: three tigers against fifteen goats on a triangular board.', 'It is lopsided on purpose. The tigers are strong; the goats are many and must work together.', 'Related hunt games are played across South Asia, including Bagh-Chal in Nepal.'],
      recs: [['nani', 9, 'Goats win when they stick together. Like a joint family, but quieter.'], ['iyer', 8, 'Asymmetric games are older than your startup, Dev.'], ['dev', 9, 'Tigers are incumbents. Goats are disruptors. I am a goat.']],
      banter: [['dev', 'I identify as a goat.'], ['pinky', 'I identify as the tiger who eats Dev.'], ['nani', 'Goats, form a wall. Tigers, starve.'], ['bunty', 'Why do the goats always lose when I play them?'], ['nani', 'Because you send them out one at a time to make friends.']] }),
    G({ id: 'chaturanga', name: 'Chaturanga', local: 'चतुरंग', aka: 'the four-limbed army, ancestor of chess', regions: ['north', 'everywhere'], cats: ['royal', 'brain', 'lawyer'], players: [2, 2], mins: 40,
      stats: { damage: 2, nani: 2, chai: 4, rules: 5 }, hint: 'Click one of your pieces (red, bottom) to see its moves, then click a square. Capture the Raja to win.',
      facts: ['Usually dated to around the sixth century, Chaturanga is the widely accepted ancestor of chess.', 'Its pieces are the four limbs of an ancient army: foot soldiers, horses, elephants and chariots, with a king and his counsellor.', 'Nobody agrees on the exact original rules, which is why Sharma Uncle loves it.'],
      recs: [['iyer', 10, 'Every chess player is just playing a fan remake.'], ['sharma', 9, 'The rules are reconstructed. Which means they can be reconstructed my way.'], ['bunty', 6, 'The elephant jumps two squares. Diagonally. Why. Who hurt it.']],
      banter: [['iyer', 'It is not a bishop, it is a gaja. An elephant.'], ['bunty', 'Why does the elephant jump?'], ['iyer', 'Because in 600 CE you did not question elephants.'], ['sharma', 'And the counsellor moves one square, diagonal only.'], ['pinky', 'So the queen used to be a man who could barely move. Interesting.']] }),
    G({ id: 'chess', name: 'Chess', local: 'शतरंज', aka: 'Shatranj, the silent rage', regions: ['everywhere'], cats: ['brain', 'hostel', 'berth'], players: [2, 2], mins: 60,
      stats: { damage: 2, nani: 3, chai: 5, rules: 1 }, hint: 'Click any square and watch a knight visit all 64 squares without repeating one.',
      facts: ['Chess descends from Chaturanga by way of Persian shatranj.', 'A ninth-century Sanskrit work on poetry by Rudrata describes verses laid out along a knight\'s path across the board.', 'Every Indian family has a relative who was "nearly a grandmaster". Ask them. They will tell you.'],
      recs: [['dev', 10, 'Pure strategy. No luck. No dice. Like my pitch deck.'], ['iyer', 9, 'Chaturanga\'s most successful child. It never calls home.'], ['pinky', 5, 'Nobody screams. Nobody cries. Why would I play this.']],
      banter: [['dev', 'I see twelve moves ahead.'], ['bunty', 'You lost in four last week.'], ['dev', 'I was testing the market.'], ['nani', 'I taught your Nana chess in 1972. He still has not won.'], ['iyer', 'Rudrata would have laid that out along a knight\'s path.']] }),
    G({ id: 'navakankari', name: 'Navakankari', local: '', aka: 'nine pebbles, the Indian morris', regions: ['south'], cats: ['nani', 'powercut', 'brain', 'berth'], players: [2, 2], mins: 20,
      stats: { damage: 3, nani: 4, chai: 2, rules: 2 }, hint: 'Place your white pebbles on the points. Three in a line is a mill, and lets you remove one of Nani\'s.',
      facts: ['Navakankari means nine pebbles; it belongs to the nine men\'s morris family played around the world.', 'Morris boards have been found scratched into old stone floors and steps, where bored people apparently waited for something.', 'Each player has nine pieces. Make a line of three, take a piece. Simple. Brutal.'],
      recs: [['nani', 10, 'I scratched this board into my own verandah. It is still there. So is my record.'], ['sharma', 7, 'You must announce your mill clearly. Mumbling a mill is not a mill.'], ['bunty', 7, 'Basically tic-tac-toe that went to the gym.']],
      banter: [['bunty', 'This is tic-tac-toe with ambition.'], ['nani', 'It is older than tic-tac-toe\'s grandmother.'], ['sharma', 'Did you announce the mill?'], ['bunty', 'I did a face.'], ['sharma', 'A face is not an announcement.']] }),
    G({ id: 'chowka', name: 'Chowka Bhara', local: '', aka: 'the Kannada cowrie race', regions: ['south'], cats: ['nani', 'powercut', 'enders'], players: [2, 4], mins: 40,
      stats: { damage: 4, nani: 5, chai: 3, rules: 3 }, hint: 'Throw four cowries. One to four up moves that many; none up is bhara, eight. You need a four or an eight to enter, and those throw again.',
      facts: ['A race game from Karnataka, played on a small square grid drawn with chalk or scratched on the floor.', 'The name is usually explained as its two best throws, four (chowka) and eight (bhara).', 'Pieces run the outer ring, turn inward and spiral to the centre, getting knocked home along the way.'],
      recs: [['nani', 10, 'Chalk on the floor, four cowries, and your whole family\'s respect on the line.'], ['pinky', 9, 'Spiral race with captures. My love language.'], ['dev', 6, 'Board drawn in chalk. Zero manufacturing cost. Interesting.']],
      banter: [['pinky', 'It\'s Ludo but the board is a chalk drawing and Nani is undefeated.'], ['nani', 'The board is a chalk drawing because we are not wasteful, Pinky.'], ['dev', 'Infinitely scalable hardware.'], ['nani', 'It is my floor, Dev.']] }),
    G({ id: 'ganjifa', name: 'Ganjifa', local: 'गंजीफ़ा', aka: 'round painted cards', regions: ['west', 'east', 'south', 'north'], cats: ['royal', 'brain', 'lawyer'], players: [3, 6], mins: 60,
      stats: { damage: 2, nani: 3, chai: 4, rules: 4 }, hint: 'Deal a hand of round cards. Click a card to turn it over. The ten suits follow the ten avatars of Vishnu.',
      facts: ['Ganjifa cards are round and hand-painted; the game flourished at the Mughal court.', 'Dashavatara Ganjifa has ten suits, one for each avatar of Vishnu, usually 120 cards in all.', 'Traditions survive in Sawantwadi in Maharashtra, Mysore and Odisha, where the craft is as prized as the game.'],
      recs: [['iyer', 10, 'Each card is a painting. Each trick is a lecture I am happy to give.'], ['nani', 8, 'My mother had a set. She did not let us touch it. We touched it.'], ['bunty', 5, 'Round cards. How do you shuffle a circle.']],
      banter: [['bunty', 'Why are the cards round?'], ['iyer', 'Why are your cards rectangular, Bunty?'], ['bunty', 'Because... cards?'], ['iyer', 'Exactly. Colonial thinking.'], ['dev', 'Round cards. Better UX. Fewer corners to bend.']] }),
    G({ id: 'business', name: 'Business', local: 'व्यापार', aka: 'the Indian trading game', regions: ['everywhere'], cats: ['enders', 'lawyer', 'hostel', 'sangeet'], players: [2, 6], mins: 180,
      stats: { damage: 5, nani: 2, chai: 4, rules: 5 }, hint: 'Roll two dice, go round the cities, buy what you land on and charge rent. Avoid Silk Board.',
      facts: ['A property-trading game sold in India under many names, with Indian cities in place of foreign streets.', 'It is the reason many Indians know which city is "expensive" before they know where it is.', 'It ends when someone goes bankrupt, or when someone\'s mother calls everyone for dinner. Usually the second.'],
      recs: [['dev', 10, 'Asset-heavy, rent-seeking, zero-sum. My kind of economy.'], ['pinky', 9, 'I bought Mumbai and Delhi and now I own your childhood.'], ['sharma', 8, 'The banker must not also be a player. I will be the banker.']],
      banter: [['dev', 'I would like to leverage my Pune property to acquire Goa.'], ['pinky', 'No.'], ['dev', 'It\'s a great deal for both of us.'], ['pinky', 'Which is how I know it isn\'t.'], ['sharma', 'The banker approves nothing until the dinner is served.']] }),
    G({ id: 'scrabble', name: 'Scrabble', local: 'स्क्रैबल', aka: 'the dictionary fight', regions: ['everywhere'], cats: ['lawyer', 'brain', 'berth'], players: [2, 4], mins: 60,
      stats: { damage: 3, nani: 3, chai: 3, rules: 5 }, hint: 'Press Play. Every rack hides an English word that English borrowed from India\'s languages.',
      facts: ['English has borrowed hundreds of words from Indian languages: jungle, shampoo, thug, guru, bangle, loot, pyjama.', 'In this version every word played is one of them. Sharma Uncle will still challenge it.', 'Letter values here follow the standard English set.'],
      recs: [['sharma', 10, 'I have a dictionary, and I am not afraid to use it.'], ['iyer', 9, 'Every Indian loanword is a tiny victory lap.'], ['bunty', 6, 'They didn\'t accept "arre". Cowards.']],
      banter: [['bunty', 'ARRE. Triple word score.'], ['sharma', 'Challenged.'], ['bunty', 'Everyone says arre!'], ['iyer', 'Everyone also says "jungle", which England borrowed from us, so play that.'], ['sharma', 'JUNGLE is valid. ARRE remains under investigation.']] }),
    G({ id: 'catan', name: 'Catan', local: 'कैटन', aka: 'the hexagon wood-for-sheep one', regions: ['everywhere'], cats: ['hostel', 'brain', 'enders'], players: [3, 4], mins: 90,
      stats: { damage: 4, nani: 1, chai: 4, rules: 3 }, hint: 'Click to reshuffle the island. Every board-game café from Bandra to Koramangala has argued over this map.',
      facts: ['A German trading game that became the default of India\'s board-game cafés.', 'Nineteen hexes, five resources, one desert and an unlimited supply of "I\'ll give you two sheep for one ore".', 'The robber sits on the desert, which Bunty considers relatable.'],
      recs: [['dev', 9, 'Supply chains, negotiation, monopolies. Basically an MBA with dice.'], ['bunty', 8, 'Wood for sheep? I have neither. I have chai.'], ['nani', 3, 'Too many rules for a game about farming. I have actually farmed.']],
      banter: [['dev', 'Anyone have ore? Paying in futures.'], ['pinky', 'What are futures.'], ['dev', 'Sheep, later.'], ['pinky', 'So, nothing, now.'], ['nani', 'In my day we traded real sheep, and we did not cry about it.']] }),
    G({ id: 'codenames', name: 'Codenames', local: 'कोडनेम्स', aka: 'the one-word-clue party game', regions: ['everywhere'], cats: ['hostel', 'sangeet', 'brain'], players: [4, 8], mins: 20,
      stats: { damage: 2, nani: 1, chai: 2, rules: 2 }, hint: 'Pinky Didi gives a one-word clue for the red team. Click the cards you think she means. Do not touch the black card.',
      facts: ['A spymaster gives a one-word clue and a number; teammates guess which cards on the grid it points to.', 'Our grid is all-India: rickshaw, mehendi, pakora, berth. One card is a trap.', 'It is the rare party game where the quiet cousin becomes a genius.'],
      recs: [['bunty', 10, 'Best game for when the sangeet runs four hours late.'], ['pinky', 8, 'I give terrible clues on purpose and still win.'], ['iyer', 7, 'Word association is just etymology with less footnoting.']],
      banter: [['pinky', 'Clue: WEDDING, three.'], ['bunty', 'Mehendi, Baraat... Mother-in-law?'], ['pinky', 'Bunty. That was the assassin.'], ['bunty', 'In fairness, at most weddings it is.'], ['nani', 'I heard that.']] })
  ];
  return { CRITICS, CATS, REGIONS, DRAMA, STATS, GAMES };
})();
