const readline = require('readline');

const MAX_MOVES = 10;
const CHOICES = ['rock', 'paper', 'scissors'];
const SHORTCUTS = { r: 'rock', p: 'paper', s: 'scissors' };
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

let pScore = 0, cScore = 0, moves = 0;

const ask = () => moves >= MAX_MOVES
    ? (console.log(`\nFinal Score — You: ${pScore} | Computer: ${cScore}\nResult: ${pScore > cScore ? 'You Won The Game!' : cScore > pScore ? 'You Lost The Game!' : 'Game Tied!'}`), rl.close())
    : rl.question(`\n[Move ${moves + 1}/${MAX_MOVES}] Choose (R)ock, (P)aper, or (S)cissors: `, (input) => {
        const cleaned = input.trim().toLowerCase();
        const move = SHORTCUTS[cleaned] || (cleaned === 'rock' || cleaned === 'paper' || cleaned === 'scissors' ? cleaned : null);
        const pIdx = move === 'rock' ? 0 : move === 'paper' ? 1 : move === 'scissors' ? 2 : -1;

        if (pIdx < 0) return console.log('Invalid move. Type R, P, S, or rock, paper, scissors.'), ask();

        const cIdx = (Math.random() * 3) | 0;
        const code = (pIdx - cIdx + 3) % 3;

        moves += 1;
        pScore += (code === 1) * 1;
        cScore += (code === 2) * 1;

        console.log(code === 0 ? `Tie! Both chose ${CHOICES[pIdx]}.` : code === 1 ? `You won! ${CHOICES[pIdx]} beats ${CHOICES[cIdx]}.` : `Computer won! ${CHOICES[cIdx]} beats ${CHOICES[pIdx]}.`);
        console.log(`Score — You: ${pScore}, Computer: ${cScore}, Moves left: ${MAX_MOVES - moves}`);
        ask();
    });

ask();