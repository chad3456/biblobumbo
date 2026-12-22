/** Comics, graphic novels, manga and board games for the Shelf explorer, plus where to buy them in India. */

export type Kind = 'comic' | 'game'

export interface Item {
  id: string
  kind: Kind
  title: string
  by: string
  /** Genres and themes, used for filtering and taste matching. */
  tags: string[]
  blurb: string
  /** Rough Indian retail price band: 1 under ₹1,000, 2 ₹1,000–3,000, 3 ₹3,000–6,000, 4 over ₹6,000. */
  price: 1 | 2 | 3 | 4
  mature?: boolean
  indian?: boolean
  /** Board games only. */
  players?: [number, number]
  minutes?: [number, number]
  /** Board games only: 1 light, 2 medium, 3 heavy. */
  weight?: 1 | 2 | 3
  /** Comics only: one sitting, a few volumes, or a long series. */
  length?: 'one' | 'few' | 'long'
}

const c = (id: string, title: string, by: string, tags: string[], blurb: string, price: Item['price'], length: Item['length'], extra: Partial<Item> = {}): Item =>
  ({ id, kind: 'comic', title, by, tags, blurb, price, length, ...extra })
const g = (id: string, title: string, by: string, tags: string[], blurb: string, price: Item['price'], players: [number, number], minutes: [number, number], weight: Item['weight'], extra: Partial<Item> = {}): Item =>
  ({ id, kind: 'game', title, by, tags, blurb, price, players, minutes, weight, ...extra })

export const ITEMS: Item[] = [
  // Superheroes
  c('watchmen', 'Watchmen', 'Alan Moore, Dave Gibbons', ['superhero', 'crime', 'literary', 'politics'], 'Retired heroes, a murdered vigilante and a Cold War clock ticking to midnight. The book that made superheroes grow up.', 2, 'one', { mature: true }),
  c('dkr', 'The Dark Knight Returns', 'Frank Miller', ['superhero', 'crime', 'action'], 'An old, angry Batman comes out of retirement for one last war on Gotham.', 2, 'one'),
  c('year-one', 'Batman: Year One', 'Frank Miller, David Mazzucchelli', ['superhero', 'crime', 'noir'], 'Bruce Wayne and Jim Gordon, both new to Gotham, both in over their heads. Lean and perfect.', 1, 'one'),
  c('long-halloween', 'Batman: The Long Halloween', 'Jeph Loeb, Tim Sale', ['superhero', 'crime', 'mystery', 'noir'], 'A killer strikes once a month on a holiday. A year-long whodunit in Gotham.', 2, 'one'),
  c('kingdom-come', 'Kingdom Come', 'Mark Waid, Alex Ross', ['superhero', 'epic', 'mythology'], 'Superman returns to a world of reckless new heroes. Painted like a cathedral ceiling.', 2, 'one'),
  c('marvels', 'Marvels', 'Kurt Busiek, Alex Ross', ['superhero', 'history', 'literary'], 'The Marvel Universe from the 1930s on, seen through the lens of one ordinary photographer.', 2, 'one'),
  c('born-again', 'Daredevil: Born Again', 'Frank Miller, David Mazzucchelli', ['superhero', 'crime', 'noir'], 'The Kingpin learns Daredevil\'s identity and takes everything. Then Matt Murdock gets back up.', 1, 'one'),
  c('infinity-gauntlet', 'The Infinity Gauntlet', 'Jim Starlin, George Pérez', ['superhero', 'cosmic', 'action', 'mcu'], 'Thanos, six stones and the snap. The comic Avengers: Infinity War borrowed from.', 2, 'one'),
  c('civil-war', 'Civil War', 'Mark Millar, Steve McNiven', ['superhero', 'politics', 'action', 'mcu'], 'Iron Man versus Captain America over registering heroes. Pick a side.', 2, 'one'),
  c('hawkeye-fraction', 'Hawkeye: My Life as a Weapon', 'Matt Fraction, David Aja', ['superhero', 'humour', 'mcu'], 'Clint Barton on his days off: a dog, a Brooklyn building and a lot of bad decisions. Funny and stylish.', 1, 'few'),
  c('immortal-hulk', 'Immortal Hulk', 'Al Ewing, Joe Bennett', ['superhero', 'horror', 'mcu'], 'The Hulk rewritten as body horror. The scariest Marvel book in years.', 2, 'long', { mature: true }),
  c('hox-pox', 'House of X / Powers of X', 'Jonathan Hickman', ['superhero', 'sci-fi', 'politics', 'mcu'], 'The X-Men build a mutant nation, and the timeline goes very strange. Big-idea superhero sci-fi.', 2, 'few'),
  c('ms-marvel', 'Ms. Marvel: No Normal', 'G. Willow Wilson, Adrian Alphona', ['superhero', 'humour', 'coming-of-age', 'mcu'], 'A Pakistani-American kid from Jersey City gets shape-shifting powers and a lot of family drama.', 1, 'few'),
  c('invincible', 'Invincible', 'Robert Kirkman, Ryan Ottley', ['superhero', 'action', 'family'], 'A teenager inherits his father\'s powers, then finds out what his father really is. Gloriously violent.', 2, 'long', { mature: true }),
  c('the-boys', 'The Boys', 'Garth Ennis, Darick Robertson', ['superhero', 'satire', 'crime'], 'What if superheroes were corporate celebrities, and absolute monsters? Filthier than the show.', 2, 'long', { mature: true }),
  c('black-hammer', 'Black Hammer', 'Jeff Lemire, Dean Ormston', ['superhero', 'mystery', 'literary'], 'Golden Age heroes stranded on a farm in a town they can\'t leave.', 2, 'few'),

  // Fantasy, sci-fi, horror
  c('sandman', 'The Sandman', 'Neil Gaiman and others', ['fantasy', 'mythology', 'literary', 'horror'], 'Dream of the Endless, gods, stories and nightmares. Ten volumes that changed comics.', 3, 'long', { mature: true }),
  c('saga', 'Saga', 'Brian K. Vaughan, Fiona Staples', ['sci-fi', 'fantasy', 'romance', 'war'], 'Star-crossed lovers from warring planets on the run with their baby. Space opera with heart and very adult content.', 2, 'long', { mature: true }),
  c('y-last-man', 'Y: The Last Man', 'Brian K. Vaughan, Pia Guerra', ['sci-fi', 'adventure', 'satire'], 'Every male mammal on Earth dies at once, except one guy and his monkey.', 2, 'long', { mature: true }),
  c('hellboy', 'Hellboy: Seed of Destruction', 'Mike Mignola', ['horror', 'mythology', 'action', 'folklore'], 'A demon raised by humans punches monsters from world folklore. The art is all shadows.', 1, 'few'),
  c('locke-key', 'Locke & Key', 'Joe Hill, Gabriel Rodríguez', ['horror', 'fantasy', 'mystery'], 'A grieving family moves into a house full of magic keys, and something in the well wants them.', 2, 'long', { mature: true }),
  c('monstress', 'Monstress', 'Marjorie Liu, Sana Takeda', ['fantasy', 'horror', 'war'], 'A girl with a monster inside her in a matriarchal steampunk Asia. Gorgeous, brutal art.', 2, 'long', { mature: true }),
  c('fables', 'Fables', 'Bill Willingham', ['fantasy', 'mystery', 'folklore'], 'Fairy-tale characters live in exile in New York. Snow White runs the place; the Big Bad Wolf is the sheriff.', 2, 'long'),
  c('walking-dead', 'The Walking Dead', 'Robert Kirkman, Charlie Adlard', ['horror', 'drama', 'survival'], 'Zombie apocalypse, but the real monsters are people. 193 issues of misery.', 2, 'long', { mature: true }),
  c('transmet', 'Transmetropolitan', 'Warren Ellis, Darick Robertson', ['sci-fi', 'satire', 'politics'], 'A drug-addled gonzo journalist versus a future American president. Furious and funny.', 2, 'long', { mature: true }),
  c('v-vendetta', 'V for Vendetta', 'Alan Moore, David Lloyd', ['politics', 'sci-fi', 'literary'], 'A masked anarchist versus a fascist Britain. Where the Guy Fawkes mask came from.', 2, 'one', { mature: true }),
  c('preacher', 'Preacher', 'Garth Ennis, Steve Dillon', ['satire', 'horror', 'western'], 'A preacher possessed by a godlike power goes looking for God, who has walked off the job.', 2, 'long', { mature: true }),
  c('paper-girls', 'Paper Girls', 'Brian K. Vaughan, Cliff Chiang', ['sci-fi', 'adventure', 'coming-of-age'], 'Four newspaper-delivery kids in 1988 get caught in a time war.', 2, 'few'),
  c('blacksad', 'Blacksad', 'Juan Díaz Canales, Juanjo Guarnido', ['crime', 'noir', 'mystery'], 'A cat private eye in 1950s America. Noir with stunning painted animals.', 2, 'few'),
  c('scott-pilgrim', 'Scott Pilgrim', 'Bryan Lee O\'Malley', ['humour', 'romance', 'action'], 'To date Ramona, a slacker must defeat her seven evil exes. Video-game logic, indie-band heart.', 2, 'long'),
  c('bone', 'Bone', 'Jeff Smith', ['fantasy', 'humour', 'adventure', 'family'], 'Three cartoon cousins lost in a Tolkien-sized fantasy. Good for every age.', 2, 'long'),

  // Literary and memoir
  c('maus', 'Maus', 'Art Spiegelman', ['literary', 'history', 'memoir'], 'A son records his father\'s survival of the Holocaust, drawn as mice and cats. Won a Pulitzer.', 2, 'one'),
  c('persepolis', 'Persepolis', 'Marjane Satrapi', ['literary', 'memoir', 'history', 'politics'], 'Growing up during the Iranian Revolution, told with sharp humour.', 2, 'one'),
  c('fun-home', 'Fun Home', 'Alison Bechdel', ['literary', 'memoir', 'family'], 'A daughter, her closeted father and a family funeral home. Funny, painful and precise.', 2, 'one'),
  c('calvin', 'The Complete Calvin and Hobbes', 'Bill Watterson', ['humour', 'family', 'classic'], 'A boy and his tiger. Still the best newspaper strip ever made.', 4, 'long'),
  c('tintin', 'The Adventures of Tintin', 'Hergé', ['adventure', 'classic', 'family', 'mystery'], 'The reporter, Snowy and Captain Haddock. The comics Indian kids grew up borrowing from the library.', 1, 'long'),
  c('asterix', 'Asterix', 'René Goscinny, Albert Uderzo', ['humour', 'history', 'classic', 'family'], 'One small Gaulish village holds out against Rome. Puns in every panel.', 1, 'long'),

  // Manga
  c('one-piece', 'One Piece', 'Eiichiro Oda', ['manga', 'adventure', 'humour', 'action'], 'A rubber-bodied pirate wants to be king of the pirates. Over 100 volumes and still going.', 1, 'long'),
  c('death-note', 'Death Note', 'Tsugumi Ohba, Takeshi Obata', ['manga', 'crime', 'mystery', 'thriller'], 'A student finds a notebook that kills anyone whose name he writes. A cat-and-mouse thriller.', 1, 'few'),
  c('aot', 'Attack on Titan', 'Hajime Isayama', ['manga', 'action', 'horror', 'politics'], 'Humanity hides behind walls from giants that eat people. Then the twists start.', 1, 'long', { mature: true }),
  c('fma', 'Fullmetal Alchemist', 'Hiromu Arakawa', ['manga', 'fantasy', 'action', 'adventure'], 'Two brothers pay a terrible price for alchemy and set out to fix it. Near perfect.', 1, 'long'),
  c('monster', 'Monster', 'Naoki Urasawa', ['manga', 'crime', 'thriller', 'mystery'], 'A surgeon saves a boy\'s life and the boy grows up to be a killer. A slow-burn masterpiece.', 1, 'long', { mature: true }),
  c('vinland', 'Vinland Saga', 'Makoto Yukimura', ['manga', 'history', 'war', 'literary'], 'A Viking revenge story that turns into a story about giving up violence.', 1, 'long', { mature: true }),
  c('berserk', 'Berserk', 'Kentaro Miura', ['manga', 'fantasy', 'horror', 'war'], 'A mercenary with a giant sword in a cursed world. Dark fantasy at its darkest.', 2, 'long', { mature: true }),
  c('akira', 'Akira', 'Katsuhiro Otomo', ['manga', 'sci-fi', 'action', 'classic'], 'Biker gangs and psychic kids in Neo-Tokyo, drawn in impossible detail.', 2, 'long', { mature: true }),
  c('chainsaw-man', 'Chainsaw Man', 'Tatsuki Fujimoto', ['manga', 'horror', 'action', 'humour'], 'A broke devil hunter fuses with his chainsaw dog. Unhinged and very funny.', 1, 'long', { mature: true }),
  c('uzumaki', 'Uzumaki', 'Junji Ito', ['manga', 'horror'], 'A town becomes obsessed with spirals. Nightmare fuel.', 2, 'one', { mature: true }),
  c('vagabond', 'Vagabond', 'Takehiko Inoue', ['manga', 'history', 'action', 'literary'], 'The life of the swordsman Miyamoto Musashi, drawn like ink paintings.', 2, 'long', { mature: true }),
  c('pluto', 'Pluto', 'Naoki Urasawa', ['manga', 'sci-fi', 'mystery', 'crime'], 'A robot detective hunts a killer of robots. A grown-up retelling of Astro Boy.', 2, 'few'),

  // Indian comics and graphic novels
  c('nagraj', 'Nagraj', 'Raj Comics', ['superhero', 'mythology', 'action', 'classic'], 'The snake-powered superhero of Raj Comics. Pure 90s desi nostalgia, in Hindi and English.', 1, 'long', { indian: true }),
  c('dhruva', 'Super Commando Dhruva', 'Raj Comics', ['superhero', 'action', 'classic'], 'Raj Comics\' power-less hero who wins with brains and a motorbike.', 1, 'long', { indian: true }),
  c('doga', 'Doga', 'Raj Comics', ['superhero', 'crime', 'action', 'noir'], 'Mumbai\'s dog-masked vigilante. Raj Comics at its grittiest.', 1, 'long', { indian: true, mature: true }),
  c('ack', 'Amar Chitra Katha', 'Anant Pai and others', ['mythology', 'history', 'classic', 'family'], 'Gods, epics and history in comic form since 1967. Every Indian childhood has a stack.', 1, 'long', { indian: true }),
  c('tinkle', 'Tinkle', 'Tinkle Studio', ['humour', 'family', 'classic'], 'Suppandi, Shikari Shambu and Tantri the Mantri. Comfort reading.', 1, 'long', { indian: true }),
  c('bhimayana', 'Bhimayana', 'Srividya Natarajan, S. Anand, Durgabai and Subhash Vyam', ['literary', 'history', 'politics', 'memoir'], 'The life of B. R. Ambedkar told in Pardhan Gond art. Unlike any other comic.', 2, 'one', { indian: true }),
  c('kari', 'Kari', 'Amruta Patil', ['literary', 'romance', 'city'], 'A young woman in Mumbai after a failed suicide pact with her lover. India\'s first graphic novel by a woman.', 2, 'one', { indian: true, mature: true }),
  c('adi-parva', 'Adi Parva: Churning of the Ocean', 'Amruta Patil', ['mythology', 'literary', 'epic'], 'The opening of the Mahabharata, retold by Ganga, in lush painted art.', 2, 'one', { indian: true }),
  c('corridor', 'Corridor', 'Sarnath Banerjee', ['literary', 'city', 'humour'], 'A second-hand bookseller in Delhi\'s Connaught Place and his strange customers. Often called India\'s first graphic novel.', 2, 'one', { indian: true }),
  c('delhi-calm', 'Delhi Calm', 'Vishwajyoti Ghosh', ['politics', 'history', 'literary'], 'Three young men in Delhi during the 1975 Emergency.', 2, 'one', { indian: true }),
  c('munnu', 'Munnu: A Boy from Kashmir', 'Malik Sajad', ['memoir', 'politics', 'history', 'literary'], 'Growing up in 1990s Kashmir, drawn with the Kashmiri people as hangul deer.', 2, 'one', { indian: true }),
  c('ravanayan', 'Ravanayan', 'Holy Cow Entertainment', ['mythology', 'fantasy', 'action', 'epic'], 'The Ramayana from Ravana\'s side, as dark fantasy.', 1, 'few', { indian: true }),
  c('sufi-comics', '40 Sufi Comics', 'Sufi Comics', ['mythology', 'literary', 'folklore'], 'Short, gentle parables from Sufi tradition, drawn simply.', 1, 'one', { indian: true }),
  c('campfire', 'Campfire Graphic Novels', 'Campfire', ['classic', 'history', 'mythology', 'family'], 'Classics, biographies and myths adapted by a Delhi publisher. Good gateway comics.', 1, 'long', { indian: true }),
  c('vimanika', 'Vimanika Comics', 'Vimanika Comics', ['mythology', 'superhero', 'action'], 'Hindu gods reimagined as modern superheroes.', 1, 'long', { indian: true }),

  // Board games: strategy
  g('catan', 'Catan', 'Klaus Teuber', ['strategy', 'trading', 'family', 'gateway'], 'Settle an island, trade sheep for bricks and fight about it. The modern gateway game.', 2, [3, 4], [60, 120], 2),
  g('ttr', 'Ticket to Ride', 'Alan R. Moon', ['family', 'gateway', 'trains'], 'Collect coloured cards and claim train routes across a map. Easy to teach in five minutes.', 3, [2, 5], [30, 60], 1),
  g('carcassonne', 'Carcassonne', 'Klaus-Jürgen Wrede', ['family', 'gateway', 'tiles'], 'Lay tiles to build a medieval landscape and score cities, roads and fields.', 2, [2, 5], [30, 45], 1),
  g('splendor', 'Splendor', 'Marc André', ['strategy', 'gateway', 'engine'], 'Collect gems, buy cards and build a jewellery empire. Quick and addictive.', 2, [2, 4], [30, 30], 1),
  g('azul', 'Azul', 'Michael Kiesling', ['strategy', 'family', 'abstract', 'pretty'], 'Draft beautiful tiles to decorate a palace wall. Looks calm, plays cut-throat.', 2, [2, 4], [30, 45], 1),
  g('7wonders', '7 Wonders', 'Antoine Bauza', ['strategy', 'engine', 'history', 'party'], 'Build an ancient civilisation in three quick card-drafting rounds, with up to seven players.', 3, [3, 7], [30, 30], 2),
  g('wingspan', 'Wingspan', 'Elizabeth Hargrave', ['strategy', 'engine', 'nature', 'pretty'], 'Attract birds to your wildlife preserves. Gorgeous, relaxing engine-building.', 3, [1, 5], [40, 70], 2),
  g('cascadia', 'Cascadia', 'Randy Flynn', ['family', 'nature', 'tiles', 'puzzle'], 'Build Pacific Northwest habitats and place wildlife in patterns. A calm puzzle.', 2, [1, 4], [30, 45], 1),
  g('everdell', 'Everdell', 'James A. Wilson', ['strategy', 'engine', 'nature', 'pretty'], 'Woodland critters build a city under a giant 3D tree.', 4, [1, 4], [40, 80], 2),
  g('tfm', 'Terraforming Mars', 'Jacob Fryxelius', ['strategy', 'engine', 'sci-fi', 'heavy'], 'Corporations compete to make Mars liveable. Long, crunchy and endlessly replayable.', 3, [1, 5], [120, 120], 3),
  g('dune-imperium', 'Dune: Imperium', 'Paul Dennen', ['strategy', 'sci-fi', 'deckbuilding'], 'Deck-building and worker placement on Arrakis. Politics, spice and backstabbing.', 3, [1, 4], [60, 120], 2),
  g('root', 'Root', 'Cole Wehrle', ['strategy', 'war', 'asymmetric', 'pretty'], 'Cute woodland animals in a ruthless war, and every faction plays completely differently.', 3, [2, 4], [60, 90], 3),
  g('scythe', 'Scythe', 'Jamey Stegmaier', ['strategy', 'engine', 'war', 'pretty'], 'Farmers and giant mechs in an alternate 1920s Europe. Stunning art.', 4, [1, 5], [90, 115], 3),
  g('brass', 'Brass: Birmingham', 'Martin Wallace and others', ['strategy', 'economic', 'history', 'heavy'], 'Build canals, railways and industries in the Industrial Revolution. Often called the best heavy game there is.', 4, [2, 4], [60, 120], 3),
  g('arnak', 'Lost Ruins of Arnak', 'Elwen and Mín', ['strategy', 'adventure', 'deckbuilding'], 'Explore a jungle island for temples and artifacts. Indiana Jones in a box.', 3, [1, 4], [30, 120], 2),
  g('jaipur', 'Jaipur', 'Sébastien Pauchon', ['two-player', 'trading', 'india', 'gateway'], 'Two traders in Jaipur race to become the Maharaja\'s merchant. The best two-player card game, and it\'s set in Rajasthan.', 1, [2, 2], [30, 30], 1),
  g('taj-mahal', 'Taj Mahal', 'Reiner Knizia', ['strategy', 'india', 'history', 'bidding'], 'Fight for influence in the crumbling Mughal Empire. A classic Knizia auction game.', 3, [3, 5], [60, 60], 2),
  g('7w-duel', '7 Wonders Duel', 'Antoine Bauza, Bruno Cathala', ['two-player', 'strategy', 'history'], 'The two-player spin-off, tense and brilliant. A favourite with couples.', 2, [2, 2], [30, 30], 2),
  g('patchwork', 'Patchwork', 'Uwe Rosenberg', ['two-player', 'puzzle', 'cosy'], 'Two players race to sew the best quilt. Twenty minutes of Tetris tension.', 2, [2, 2], [15, 30], 1),

  // Co-op
  g('pandemic', 'Pandemic', 'Matt Leacock', ['co-op', 'gateway', 'strategy'], 'Work together to cure four diseases before they wipe out the world. Lose together, too.', 2, [2, 4], [45, 45], 2),
  g('spirit-island', 'Spirit Island', 'R. Eric Reuss', ['co-op', 'strategy', 'heavy', 'fantasy'], 'Play island spirits defending the land from colonisers. Hard and rewarding.', 4, [1, 4], [90, 120], 3),
  g('gloomhaven-jotl', 'Gloomhaven: Jaws of the Lion', 'Isaac Childres', ['co-op', 'fantasy', 'campaign', 'dungeon'], 'A tactical dungeon crawl campaign, the friendlier way into Gloomhaven.', 3, [1, 4], [30, 120], 3),
  g('the-crew', 'The Crew: Mission Deep Sea', 'Thomas Sing', ['co-op', 'card', 'puzzle'], 'A co-op trick-taking game where you can barely talk. Feels like telepathy.', 1, [2, 5], [20, 20], 1),
  g('hanabi', 'Hanabi', 'Antoine Bauza', ['co-op', 'card', 'puzzle'], 'Hold your cards facing out and rely on friends\' hints to build fireworks.', 1, [2, 5], [25, 25], 1),
  g('mysterium', 'Mysterium', 'Oleksandr Nevskiy, Oleg Sidorenko', ['co-op', 'deduction', 'horror', 'pretty'], 'A silent ghost sends dream-cards to psychics solving its murder.', 3, [2, 7], [42, 42], 1),
  g('arkham-lcg', 'Arkham Horror: The Card Game', 'Nate French, Matthew Newman', ['co-op', 'horror', 'campaign', 'mystery'], 'Investigators against Lovecraftian horrors in a story-driven deckbuilding campaign.', 3, [1, 2], [60, 120], 3),
  g('marvel-champions', 'Marvel Champions', 'Michael Boggs, Nate French, Caleb Grace', ['co-op', 'superhero', 'card', 'mcu'], 'Team up as Marvel heroes against Rhino, Ultron and friends. Endless expansions.', 3, [1, 4], [45, 90], 2),
  g('marvel-united', 'Marvel United', 'Andrea Chiarvesio, Eric M. Lang', ['co-op', 'superhero', 'family', 'mcu'], 'Cute chibi heroes against a villain. A light co-op for Marvel fans.', 2, [1, 4], [40, 40], 1),

  // Party and social
  g('codenames', 'Codenames', 'Vlastimil Chvátil', ['party', 'word', 'gateway'], 'Two spymasters give one-word clues to steer their team. Perfect for a big group.', 1, [2, 8], [15, 15], 1),
  g('dixit', 'Dixit', 'Jean-Louis Roubira', ['party', 'creative', 'pretty', 'family'], 'Tell a story about a dreamlike picture, but not too obvious.', 2, [3, 8], [30, 30], 1),
  g('wavelength', 'Wavelength', 'Wolfgang Warsch, Alex Hague, Justin Vickers', ['party', 'social'], 'Guess where your friend\'s clue sits on a scale, like "underrated to overrated."', 2, [2, 12], [30, 45], 1),
  g('just-one', 'Just One', 'Ludovic Roudy, Bruno Sautter', ['party', 'word', 'co-op', 'family'], 'Everyone writes a one-word clue, and duplicates get cancelled.', 2, [3, 7], [20, 20], 1),
  g('telestrations', 'Telestrations', 'USAopoly', ['party', 'drawing', 'humour'], 'Telephone, but with drawings. Bad artists make it better.', 2, [4, 8], [30, 30], 1),
  g('exploding-kittens', 'Exploding Kittens', 'Elan Lee, Matthew Inman', ['party', 'card', 'humour'], 'Russian roulette with cats. Quick, silly and loud.', 1, [2, 5], [15, 15], 1),
  g('sushi-go-party', 'Sushi Go Party!', 'Phil Walker-Harding', ['party', 'family', 'card'], 'Draft the best sushi meal. Easy enough for a family dinner.', 2, [2, 8], [20, 20], 1),
  g('dobble', 'Dobble / Spot It!', 'Denis Blanchot', ['party', 'family', 'speed'], 'Every pair of cards shares exactly one symbol. Find it first.', 1, [2, 8], [15, 15], 1),
  g('king-of-tokyo', 'King of Tokyo', 'Richard Garfield', ['party', 'dice', 'family'], 'Giant monsters fight over Tokyo with dice. Kaiju Yahtzee.', 2, [2, 6], [30, 30], 1),

  // Bluffing and deduction
  g('avalon', 'The Resistance: Avalon', 'Don Eskridge', ['bluffing', 'deduction', 'party', 'social'], 'Knights of Arthur, with traitors among them. Accusations guaranteed.', 1, [5, 10], [30, 30], 1),
  g('secret-hitler', 'Secret Hitler', 'Goat, Wolf & Cabbage', ['bluffing', 'deduction', 'party', 'politics'], 'Liberals against hidden fascists in 1930s Germany. Lies, accusations and broken friendships.', 2, [5, 10], [45, 45], 1),
  g('one-night', 'One Night Ultimate Werewolf', 'Ted Alspach, Akihisa Okui', ['bluffing', 'deduction', 'party'], 'Werewolf in ten minutes, no moderator, no elimination.', 1, [3, 10], [10, 10], 1),
  g('coup', 'Coup', 'Rikki Tahta', ['bluffing', 'card', 'party'], 'Claim any role and dare others to call your bluff. Fifteen minutes of lying.', 1, [2, 6], [15, 15], 1),
  g('skull', 'Skull', 'Hervé Marly', ['bluffing', 'party'], 'Pure bluffing with coasters. Easy to teach, impossible to master.', 1, [3, 6], [30, 30], 1),
  g('love-letter', 'Love Letter', 'Seiji Kanai', ['bluffing', 'card', 'deduction'], 'Sixteen cards, deduction and luck. Fits in your pocket.', 1, [2, 6], [20, 20], 1),
  g('betrayal', 'Betrayal at House on the Hill', 'Bruce Glassco and others', ['horror', 'adventure', 'story'], 'Explore a haunted house until one player turns traitor. A B-movie in a box.', 3, [3, 6], [60, 60], 2),

  // Indian classics
  g('carrom', 'Carrom', 'Traditional', ['classic', 'india', 'family', 'dexterity'], 'Flick the striker, pocket the queen, argue about fouls. Every Indian building has a board.', 2, [2, 4], [30, 30], 1, { indian: true }),
  g('ludo', 'Ludo', 'From Pachisi', ['classic', 'india', 'family', 'dice'], 'Descended from Pachisi, the game Akbar played with real people as pieces. Now mostly played on phones.', 1, [2, 4], [30, 30], 1, { indian: true }),
  g('pallanguzhi', 'Pallanguzhi', 'Traditional, South India', ['classic', 'india', 'abstract', 'two-player'], 'A South Indian mancala game of sowing seeds or shells. Grandmothers are unbeatable at it.', 1, [2, 2], [20, 20], 1, { indian: true }),
  g('snakes-ladders', 'Snakes and Ladders', 'From Moksha Patam', ['classic', 'india', 'family', 'dice'], 'Born in India as Moksha Patam, a game about virtue and vice. Now about rage.', 1, [2, 6], [20, 20], 1, { indian: true }),
  g('chess', 'Chess', 'From Chaturanga', ['classic', 'india', 'abstract', 'two-player', 'strategy'], 'Born in India as Chaturanga. Gukesh and Pragg have made it cool again.', 1, [2, 2], [10, 60], 2, { indian: true }),
]

/** Taste presets: "If you loved…" mapped to tags. */
export const TASTES: { id: string; label: string; tags: string[] }[] = [
  { id: 'mcu', label: 'Marvel movies', tags: ['superhero', 'mcu', 'action', 'cosmic'] },
  { id: 'got', label: 'Game of Thrones', tags: ['fantasy', 'war', 'politics', 'epic', 'strategy'] },
  { id: 'crime', label: 'Breaking Bad, Narcos', tags: ['crime', 'noir', 'thriller', 'bluffing'] },
  { id: 'anime', label: 'Anime', tags: ['manga', 'action', 'fantasy'] },
  { id: 'myth', label: 'Ramayana, Mahabharata', tags: ['mythology', 'epic', 'folklore', 'india'] },
  { id: 'horror', label: 'Horror, Stranger Things', tags: ['horror', 'mystery', 'sci-fi'] },
  { id: 'sitcom', label: 'The Office, Friends', tags: ['humour', 'party', 'social', 'word'] },
  { id: 'sherlock', label: 'Sherlock, murder mysteries', tags: ['mystery', 'deduction', 'crime', 'detective'] },
  { id: 'scifi', label: 'Dune, Interstellar', tags: ['sci-fi', 'cosmic', 'strategy'] },
  { id: 'nature', label: 'Nature documentaries', tags: ['nature', 'pretty', 'cosy', 'puzzle'] },
  { id: 'history', label: 'History podcasts', tags: ['history', 'politics', 'economic'] },
  { id: 'literary', label: 'Booker Prize novels', tags: ['literary', 'memoir', 'city'] },
  { id: 'brain', label: 'Puzzles and brain teasers', tags: ['puzzle', 'abstract', 'strategy', 'engine', 'heavy'] },
  { id: 'chill', label: 'Chill nights with family', tags: ['family', 'gateway', 'classic', 'cosy'] },
]

export type City = 'Online' | 'Mumbai' | 'Delhi NCR' | 'Bengaluru' | 'Hyderabad' | 'Chennai' | 'Kolkata' | 'Pune'
export const CITIES: City[] = ['Online', 'Mumbai', 'Delhi NCR', 'Bengaluru', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune']

export interface Store {
  name: string
  city: City
  area?: string
  sells: Kind[]
  type: 'online' | 'shop' | 'cafe' | 'market'
  note: string
  /** Only set for sites we are confident of; everything else links to a Maps or web search. */
  url?: string
}

export const STORES: Store[] = [
  // Online
  { name: 'Amazon.in', city: 'Online', sells: ['comic', 'game'], type: 'online', url: 'https://www.amazon.in', note: 'Biggest range of both. Buy from the publisher\'s or a well-rated seller\'s listing; board game fakes do turn up.' },
  { name: 'Flipkart', city: 'Online', sells: ['comic', 'game'], type: 'online', url: 'https://www.flipkart.com', note: 'Good for manga and popular board games, often with bank offers.' },
  { name: 'The Comic Book Store', city: 'Online', sells: ['comic'], type: 'online', url: 'https://thecomicbookstore.in', note: 'Original Marvel and DC comics and graphic novels, shipped across India.' },
  { name: 'Entertainment Store', city: 'Online', sells: ['comic'], type: 'online', url: 'https://entertainmentstore.in', note: 'Marvel, DC, manga and humour titles.' },
  { name: 'Comineyy', city: 'Online', sells: ['comic'], type: 'online', url: 'https://comineyy.in', note: 'Marvel, DC, manga and collectible issues.' },
  { name: 'Bookswagon', city: 'Online', sells: ['comic'], type: 'online', url: 'https://www.bookswagon.com', note: 'Online bookstore with a deep graphic novel and manga catalogue.' },
  { name: 'Crossword', city: 'Online', sells: ['comic', 'game'], type: 'online', url: 'https://www.crossword.in', note: 'National bookstore chain with stores in most cities; stocks graphic novels, manga and family games.' },
  { name: 'Boardgames India', city: 'Online', sells: ['game'], type: 'online', url: 'https://www.boardgamesindia.com', note: 'Authentic international and Indian-made board games, and a list of partner stores across the country.' },
  { name: 'Bored Game Company', city: 'Online', sells: ['game'], type: 'online', note: 'Widely trusted by Indian board gamers for imported hobby games; also has a store in Pune.' },
  { name: 'Boardway India', city: 'Online', sells: ['game'], type: 'online', note: 'Recommended by Indian board game communities for hobby titles.' },
  { name: 'Mozaic Games', city: 'Online', sells: ['game'], type: 'online', note: 'Recommended by Indian board game communities for hobby titles.' },
  { name: 'Hamleys', city: 'Online', sells: ['game'], type: 'online', note: 'Toy chain in malls across India. Family games and classics, fewer hobby titles.' },

  // Mumbai
  { name: 'The Comic Book Store', city: 'Mumbai', area: 'Bandra', sells: ['comic'], type: 'shop', note: 'Billed as India\'s first licensed comic bookstore. Marvel, DC and premium editions.' },
  { name: 'Granth', city: 'Mumbai', area: 'Juhu', sells: ['comic'], type: 'shop', note: 'Two-floor bookstore with Vertigo, Dark Horse, DC, Marvel and Archie.' },
  { name: 'Kitab Khana', city: 'Mumbai', area: 'Fort', sells: ['comic'], type: 'shop', note: 'One of Mumbai\'s biggest bookstores, with graphic novels and manga.' },
  { name: 'Title Waves', city: 'Mumbai', area: 'Bandra West', sells: ['comic'], type: 'shop', note: 'Neatly organised bookstore with a graphic novel section.' },
  { name: 'Fort pavement booksellers', city: 'Mumbai', area: 'Fort', sells: ['comic'], type: 'market', note: 'Cheap second-hand comics. Hit or miss, which is half the fun.' },
  { name: 'Chai and Games', city: 'Mumbai', area: 'Vile Parle West', sells: ['game'], type: 'cafe', note: 'Board game café; try before you buy.' },
  { name: 'PAIR A DICE', city: 'Mumbai', area: 'Andheri West', sells: ['game'], type: 'cafe', note: 'Board game café with a big library.' },
  { name: 'Board Game Adda', city: 'Mumbai', area: 'Mulund West', sells: ['game'], type: 'cafe', note: 'Board game café.' },
  { name: 'Bombay Board Game Club', city: 'Mumbai', area: 'Vile Parle', sells: ['game'], type: 'cafe', note: 'Long-running club and venue for game nights.' },

  // Delhi NCR
  { name: 'Raja Pocket Books', city: 'Delhi NCR', area: 'Chandni Chowk area', sells: ['comic'], type: 'shop', note: 'The home of Raj Comics, in Hindi and English. Nagraj, Dhruva and Doga.' },
  { name: 'Midland The Book Shop', city: 'Delhi NCR', area: 'South Extension', sells: ['comic'], type: 'shop', note: 'Archie, Tintin and Asterix to offbeat manga.' },
  { name: 'Bahrisons Booksellers', city: 'Delhi NCR', area: 'Khan Market', sells: ['comic'], type: 'shop', note: 'Classic Delhi bookstore with a good graphic novel shelf.' },
  { name: 'Sunday Book Market', city: 'Delhi NCR', area: 'Daryaganj / Mahila Haat', sells: ['comic'], type: 'market', note: 'Second-hand treasure hunt for Asterix, Calvin and Hobbes and old DC.' },
  { name: 'Game On Board', city: 'Delhi NCR', area: 'Malviya Nagar and Gurugram Sector 51', sells: ['game'], type: 'cafe', note: 'Board game café with two locations.' },
  { name: 'Got Board', city: 'Delhi NCR', sells: ['game'], type: 'cafe', note: 'Board game café.' },

  // Bengaluru
  { name: 'Blossom Book House', city: 'Bengaluru', area: 'Church Street', sells: ['comic'], type: 'shop', note: 'Three floors of new and used books, with the most eclectic graphic novel collection in town.' },
  { name: 'Gangarams Book Bureau', city: 'Bengaluru', area: 'Ashok Nagar', sells: ['comic'], type: 'shop', note: 'Indian and international graphic novels.' },
  { name: 'Sapna Book House', city: 'Bengaluru', area: 'Several branches', sells: ['comic', 'game'], type: 'shop', note: 'Big bookstore chain; graphic novels plus family games.' },
  { name: 'Surya Book Stall', city: 'Bengaluru', area: 'Malleswaram', sells: ['comic'], type: 'shop', note: 'Small shop for Tintin, Archie, Tinkle and Asterix.' },
  { name: 'Boardgames Bazaar (Dice Toy Labs)', city: 'Bengaluru', area: 'Basaveshwaranagar', sells: ['game'], type: 'shop', note: 'Dedicated board game shop.' },
  { name: 'VictoryPoint Board Games', city: 'Bengaluru', area: 'Kadubeesanahalli', sells: ['game'], type: 'shop', note: 'Board game retailer.' },
  { name: 'Now Boarding', city: 'Bengaluru', area: 'Jayanagar', sells: ['game'], type: 'cafe', note: 'Board game café.' },
  { name: 'Board 4 Bored', city: 'Bengaluru', area: 'Basavanagudi and RR Nagar', sells: ['game'], type: 'cafe', note: 'Board game café.' },

  // Hyderabad
  { name: 'Get On Board', city: 'Hyderabad', area: 'Jubilee Hills', sells: ['game'], type: 'cafe', note: 'Billed as one of India\'s biggest board game collections.' },
  { name: 'ParaDice', city: 'Hyderabad', sells: ['game'], type: 'cafe', note: 'Board game café.' },
  { name: 'Board Café', city: 'Hyderabad', area: 'Several branches', sells: ['game'], type: 'cafe', note: 'Board game café chain.' },

  // Chennai
  { name: 'Gameistry', city: 'Chennai', area: 'Egmore', sells: ['game'], type: 'cafe', note: 'Chennai\'s largest board game café; also sells games online.' },
  { name: 'The Board Game Lounge', city: 'Chennai', area: 'Adyar', sells: ['game'], type: 'cafe', note: 'Chennai\'s first board game café.' },
  { name: 'Gamesync', city: 'Chennai', area: 'Velachery', sells: ['game'], type: 'cafe', note: 'Highly rated board game café.' },
  { name: 'The Board Room', city: 'Chennai', area: 'Mylapore', sells: ['game'], type: 'cafe', note: 'Board game venue and retail partner.' },
  { name: 'Higginbothams', city: 'Chennai', area: 'Anna Salai', sells: ['comic'], type: 'shop', note: 'One of India\'s oldest bookstores.' },

  // Kolkata
  { name: 'Oxford Bookstore', city: 'Kolkata', area: 'Park Street', sells: ['comic', 'game'], type: 'shop', note: 'Historic bookstore with graphic novels and games.' },
  { name: 'College Street book market', city: 'Kolkata', area: 'College Street', sells: ['comic'], type: 'market', note: 'Asia\'s biggest second-hand book market. Dig for old Tintin and Indrajal Comics.' },
  { name: 'PAIR A DICE', city: 'Kolkata', area: 'Royd Street, near Park Street', sells: ['game'], type: 'cafe', note: 'Board game café.' },
  { name: 'Gamerheads', city: 'Kolkata', area: 'Palm Avenue', sells: ['game'], type: 'cafe', note: 'Board game café and retail partner.' },

  // Pune
  { name: 'Bored Game Company', city: 'Pune', sells: ['game'], type: 'shop', note: 'Physical store of the online hobby-game retailer.' },
  { name: 'Comics & Brics Cafe', city: 'Pune', area: 'Koregaon Park', sells: ['comic', 'game'], type: 'cafe', note: 'Comics, games and coffee.' },
  { name: 'Gameflix Entertainment', city: 'Pune', sells: ['game'], type: 'cafe', note: 'Board game café.' },
]

/** A link for a store: its site if we know it, otherwise Google Maps for physical places or a web search for online ones. */
export function storeLink(s: Store): string {
  if (s.url) return s.url
  const q = encodeURIComponent([s.name, s.area, s.city === 'Online' ? 'India' : s.city].filter(Boolean).join(' '))
  return s.type === 'online' ? `https://www.google.com/search?q=${q}` : `https://www.google.com/maps/search/?api=1&query=${q}`
}

export const amazonSearch = (i: Item) =>
  `https://www.amazon.in/s?k=${encodeURIComponent(i.title + (i.kind === 'game' ? ' board game' : ' ' + i.by.split(',')[0]))}`

/** Score an item against chosen tastes and genres; higher is a better match. */
export function score(item: Item, tags: Set<string>): number {
  if (!tags.size) return 0
  return item.tags.reduce((n, t) => n + (tags.has(t) ? 1 : 0), 0)
}
