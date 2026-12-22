/** A serious morality test built on Marvel dilemmas and real moral philosophy. */

export type Hero = 'rogers' | 'stark' | 'parker' | 'doom' | 'thanos' | 'wanda' | 'thor'

export interface Archetype {
  id: Hero
  name: string
  creed: string
  philosophy: string
  light: string
  shadow: string
  read: string
}

export const ARCHETYPES: Record<Hero, Archetype> = {
  rogers: {
    id: 'rogers', name: 'Steve Rogers', creed: 'Duty and conscience',
    philosophy: 'Deontology (Immanuel Kant): some things are right or wrong whatever the outcome, and people are never just a means to an end.',
    light: 'You keep your word, you can\'t be bought, and you stand up when it costs you.',
    shadow: 'Certainty can turn into stubbornness. Sometimes "I won\'t move" leaves people worse off than a compromise would.',
    read: 'Captain America: The Winter Soldier; Captain America: Civil War (the comic and the film).',
  },
  stark: {
    id: 'stark', name: 'Tony Stark', creed: 'Fix it, whatever it takes',
    philosophy: 'Consequentialism (John Stuart Mill): judge an act by what it does to the world, and use every tool you have to make things better.',
    light: 'You take responsibility for the future and you build instead of complaining.',
    shadow: 'Control can feel like caring. Ultron was built to protect people, too.',
    read: 'Iron Man: Extremis; Demon in a Bottle; Civil War.',
  },
  parker: {
    id: 'parker', name: 'Peter Parker', creed: 'With great power, great responsibility',
    philosophy: 'Virtue and care ethics (Aristotle, Carol Gilligan): who you are shows in how you treat the people right in front of you, again and again.',
    light: 'You show up for people, quietly, without needing credit, even when it costs you your own life.',
    shadow: 'Responsibility can become guilt you never put down. You don\'t have to carry everything alone.',
    read: 'Kraven\'s Last Hunt; The Night Gwen Stacy Died; Spider-Man: No Way Home.',
  },
  doom: {
    id: 'doom', name: 'Victor von Doom', creed: 'Order through strength',
    philosophy: 'Hobbes and Plato\'s philosopher-king: without a strong ruler life is "nasty, brutish and short," so the wisest should rule.',
    light: 'You refuse to accept suffering as normal, and you have the will to end it.',
    shadow: 'You trust no one but yourself. Everyone else becomes a subject, and history is full of "benevolent" tyrants.',
    read: 'Fantastic Four: Unthinkable; Books of Doom; Secret Wars (2015); Infamous Iron Man.',
  },
  thanos: {
    id: 'thanos', name: 'Thanos', creed: 'The cold arithmetic',
    philosophy: 'Utilitarianism pushed to its extreme: if the numbers say so, any sacrifice is justified.',
    light: 'You look at hard problems that others avoid and you don\'t flinch.',
    shadow: 'When people become numbers, you can justify anything. The math was also wrong.',
    read: 'The Infinity Gauntlet; The Thanos Imperative; Thanos: Infinity Siblings.',
  },
  wanda: {
    id: 'wanda', name: 'Wanda Maximoff', creed: 'Love above everything',
    philosophy: 'David Hume: "Reason is, and ought only to be, the slave of the passions." What we love decides what we do.',
    light: 'You love fiercely and you feel the weight of loss honestly.',
    shadow: 'Grief that\'s never faced can bend the whole world around it, and other people pay for it.',
    read: 'WandaVision; House of M; Vision (Tom King).',
  },
  thor: {
    id: 'thor', name: 'Thor', creed: 'Still standing',
    philosophy: 'Existentialism (Albert Camus): life has no guaranteed meaning, and you keep going anyway. "One must imagine Sisyphus happy."',
    light: 'You\'ve fallen apart and come back. You know that asking for help is strength, not weakness.',
    shadow: 'Recovery isn\'t a straight line, and humour can hide how bad things really are.',
    read: 'Thor: God of Thunder (Jason Aaron); The Mighty Thor; Avengers: Endgame.',
  },
}

export interface Question {
  setup: string
  ask: string
  from: string
  options: { text: string; to: Partial<Record<Hero, number>> }[]
  /** Questions that touch on grief or depression get a gentle note. */
  care?: boolean
}

export const QUESTIONS: Question[] = [
  {
    from: 'Captain America: Civil War',
    setup: 'After a mission goes wrong and civilians die, 117 countries want every superhero to answer to a UN panel.',
    ask: 'Do you sign?',
    options: [
      { text: 'Yes. Power without oversight is how tyrants are made.', to: { stark: 2 } },
      { text: 'No. I can\'t hand my conscience to a committee that may send me to do wrong.', to: { rogers: 2 } },
      { text: 'Sign, but keep quietly helping the people the panel ignores.', to: { parker: 2 } },
      { text: 'Only if I chair the panel.', to: { doom: 2 } },
    ],
  },
  {
    from: 'The trolley problem, at cosmic scale',
    setup: 'A war is coming that will kill millions. You can stop it for certain, but only by wiping out one innocent town of 5,000.',
    ask: 'What do you do?',
    options: [
      { text: 'Do it. Five thousand is less than millions; refusing is also a choice.', to: { thanos: 2, stark: 1 } },
      { text: 'Never. You don\'t trade innocent lives, whatever the numbers.', to: { rogers: 2 } },
      { text: 'Keep searching for a third way until the last second, even at my own risk.', to: { parker: 2, stark: 1 } },
      { text: 'Take control of both armies so the war can\'t happen at all.', to: { doom: 2 } },
    ],
  },
  {
    from: 'Amazing Fantasy #15',
    setup: 'You let a thief run past you because it wasn\'t your problem. That night, he kills someone you love.',
    ask: 'What do you do with that?',
    options: [
      { text: 'Carry it forever, and let it drive me to protect strangers.', to: { parker: 2 } },
      { text: 'Grieve it fully, then forgive myself. Guilt alone helps no one.', to: { thor: 2 } },
      { text: 'Build a system so that no one can ever get away like that again.', to: { stark: 2, doom: 1 } },
      { text: 'Make sure every criminal in the city is afraid of me.', to: { doom: 2 } },
    ],
  },
  {
    from: 'Avengers: Age of Ultron',
    setup: 'You can build an AI that might protect Earth from every future invasion. You can\'t fully test it, and the world hasn\'t agreed to it.',
    ask: 'Do you build it?',
    options: [
      { text: 'Yes. Waiting is also a risk, and I can see what\'s coming.', to: { stark: 2 } },
      { text: 'No. Not without the consent of the people it would protect.', to: { rogers: 2 } },
      { text: 'Yes, but the only off switch stays in my hand.', to: { doom: 2 } },
      { text: 'No. Some power shouldn\'t exist at all.', to: { parker: 1, rogers: 1 } },
    ],
  },
  {
    from: 'WandaVision',
    care: true,
    setup: 'The person you loved most is gone. You can rewrite reality so they come back, but the people around you become characters in your story.',
    ask: 'Do you do it?',
    options: [
      { text: 'Yes. Love is worth anything.', to: { wanda: 2 } },
      { text: 'No. A life built on other people\'s freedom isn\'t really a life.', to: { rogers: 2 } },
      { text: 'Visit the dream once, say goodbye properly, then let it go.', to: { thor: 2 } },
      { text: 'Use the power to make sure no one else ever loses someone.', to: { stark: 1, doom: 1 } },
    ],
  },
  {
    from: 'Avengers: Endgame, five years later',
    care: true,
    setup: 'You failed at the thing that mattered most. For weeks you\'ve barely left your room. Your friends keep calling.',
    ask: 'What do you do?',
    options: [
      { text: 'Pick up and tell them honestly that I\'m not okay.', to: { thor: 2 } },
      { text: 'Bury myself in work so I don\'t have to feel it.', to: { stark: 2 } },
      { text: 'Disappear and deal with it alone. I don\'t want to be a burden.', to: { parker: 2 } },
      { text: 'Decide the world is broken and someone has to fix it, by force if needed.', to: { thanos: 2 } },
    ],
  },
  {
    from: 'Spider-Man: No Way Home',
    setup: 'The people you love are in danger simply because of who you are.',
    ask: 'What do you do?',
    options: [
      { text: 'Have them forget me completely, so they\'re safe, even if I\'m alone.', to: { parker: 2 } },
      { text: 'Tell them the whole truth and let them choose for themselves.', to: { rogers: 2 } },
      { text: 'Build them better protection than anyone has ever had.', to: { stark: 2 } },
      { text: 'Make it known that anyone who touches them answers to me.', to: { doom: 2 } },
    ],
  },
  {
    from: 'Latveria',
    setup: 'You can rule a poor country with an iron hand. Hunger and crime would vanish within ten years. So would free elections and a free press.',
    ask: 'Do you take the throne?',
    options: [
      { text: 'Yes. Full stomachs come before ballots.', to: { doom: 2, thanos: 1 } },
      { text: 'No. Freedom isn\'t a trade, even for bread.', to: { rogers: 2 } },
      { text: 'Only for a fixed term, with a plan to hand power back.', to: { stark: 2 } },
      { text: 'No. Help from outside, never rule.', to: { parker: 2 } },
    ],
  },
  {
    from: 'Captain America: Civil War',
    setup: 'Your oldest friend killed someone\'s parents years ago, while brainwashed. The victim\'s son wants justice.',
    ask: 'What do you do?',
    options: [
      { text: 'Protect my friend. He wasn\'t in control.', to: { rogers: 2, wanda: 1 } },
      { text: 'He has to face the law, even if it breaks my heart.', to: { stark: 2 } },
      { text: 'Bring them face to face and try to get both of them through it.', to: { parker: 2 } },
      { text: 'Hide him in my country, under my protection, no questions.', to: { doom: 2 } },
    ],
  },
  {
    from: 'The end of Endgame',
    setup: 'You can go back in time and live a quiet life with the person you love, leaving your duties to others.',
    ask: 'Do you go?',
    options: [
      { text: 'Yes. I\'ve given enough. I\'m allowed a life too.', to: { thor: 1, rogers: 1 } },
      { text: 'No. People still need me here.', to: { parker: 2 } },
      { text: 'Go back, but fix every mistake I ever made while I\'m there.', to: { stark: 1, wanda: 1 } },
      { text: 'Go back and take power before anything goes wrong.', to: { doom: 2 } },
    ],
  },
  {
    from: 'The Infinity Gauntlet',
    setup: 'You hold all six Infinity Stones. One snap, and reality does what you want.',
    ask: 'What do you snap?',
    options: [
      { text: 'Halve all life, so the rest finally have enough.', to: { thanos: 2 } },
      { text: 'Erase every weapon on Earth.', to: { stark: 2 } },
      { text: 'Destroy the stones. No one should have this.', to: { rogers: 2, parker: 1 } },
      { text: 'Bring back everyone I\'ve ever lost.', to: { wanda: 2 } },
    ],
  },
  {
    from: 'Machiavelli, The Prince',
    setup: '"It is much safer to be feared than loved, if you cannot be both."',
    ask: 'As a leader, which do you choose?',
    options: [
      { text: 'Feared. Love is unreliable; fear is not.', to: { doom: 2 } },
      { text: 'Loved. Fear breeds rebellion; loyalty lasts.', to: { parker: 2 } },
      { text: 'Neither. Trusted, because I always keep my word.', to: { rogers: 2 } },
      { text: 'Neither. Judged by results, nothing else.', to: { stark: 1, thanos: 1 } },
    ],
  },
  {
    from: 'House of M',
    care: true,
    setup: 'Your power lost control and people died. It was an accident, but it was you.',
    ask: 'What now?',
    options: [
      { text: 'Withdraw from everyone. I can\'t risk hurting anyone again.', to: { wanda: 2 } },
      { text: 'Turn myself in and accept whatever comes.', to: { rogers: 2 } },
      { text: 'Turn the guilt into work: make sure it can never happen again.', to: { stark: 2 } },
      { text: 'Keep helping, and carry it with me every day.', to: { parker: 2 } },
    ],
  },
  {
    from: 'Camus, The Myth of Sisyphus',
    setup: 'You\'ve lost battles, friends and years. Nothing guarantees it gets better.',
    ask: 'Why keep going?',
    options: [
      { text: 'Because someone has to, and I can.', to: { parker: 2 } },
      { text: 'Because it\'s right, even if no one ever knows.', to: { rogers: 2 } },
      { text: 'Because I can still build a better future.', to: { stark: 2 } },
      { text: 'Because I\'m still here, and today that\'s enough.', to: { thor: 2 } },
      { text: 'Because the plan isn\'t finished.', to: { doom: 1, thanos: 1 } },
    ],
  },
]

export function tally(answers: number[]): { hero: Hero; pts: number; pct: number }[] {
  const pts: Record<Hero, number> = { rogers: 0, stark: 0, parker: 0, doom: 0, thanos: 0, wanda: 0, thor: 0 }
  answers.forEach((a, qi) => {
    const opt = QUESTIONS[qi]?.options[a]
    if (opt) for (const [h, n] of Object.entries(opt.to)) pts[h as Hero] += n ?? 0
  })
  const total = Object.values(pts).reduce((x, y) => x + y, 0) || 1
  return (Object.keys(pts) as Hero[])
    .map((hero) => ({ hero, pts: pts[hero], pct: Math.round((pts[hero] / total) * 100) }))
    .sort((a, b) => b.pts - a.pts)
}
