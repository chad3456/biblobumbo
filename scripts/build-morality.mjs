// Rebuilds public/chaal/morality-cards.js from the card lists in public/chaal/morality/*.txt (one card per line).
// Run: npm run cards
import fs from 'node:fs';
const d=new URL('../public/chaal/', import.meta.url).pathname;
const rd=f=>fs.readFileSync(d+'morality/'+f,'utf8').split('\n').map(s=>s.trim()).filter(Boolean);
const black=fs.readdirSync(d+'morality').filter(f=>/^black\d*\.txt$/.test(f)).sort().flatMap(rd), white=fs.readdirSync(d+'morality').filter(f=>/^white\d+\.txt$/.test(f)).sort().flatMap(rd);
const quips=['Morally bankrupt. Point.','Your therapist will hear about this. Winner.','Philosophically sound. Spiritually filthy.','Kant is spinning. Take the card.','That was disgusting. Do it again.','Nani fainted. We count that as a laugh.','Socrates drank hemlock for less. Point.','Peer-reviewed and approved by the gutter.','HR has been notified. You win anyway.','The ethics committee resigned. Point.','We are all going to hell, you first.','Deeply wrong, technically correct.','Offensive, accurate and somehow about my family.','Nobody here is going to heaven. Point.','That one gets you uninvited from Diwali. Winner.','Your mother would be ashamed. I am proud.','I am cancelling you and also giving you the point.','No apology accepted, because none needed. Point.'];
const out='/* Against Morality: an original Chaal deck. Black cards ask serious, high-minded questions; white cards answer them badly.\n   Every card is written for Chaal. Source lists live in morality/*.txt; regenerate this file from them. */\nwindow.MORALITY = '+JSON.stringify({black,white,quips},null,0).replace(/","/g,'",\n"')+';\n';
fs.writeFileSync(d+'morality-cards.js',out);
console.log(black.length, white.length, black.filter(b=>(b.match(/____/g)||[]).length>1).length+' pick2', black.filter(b=>!b.includes('____')).length+' questions');
