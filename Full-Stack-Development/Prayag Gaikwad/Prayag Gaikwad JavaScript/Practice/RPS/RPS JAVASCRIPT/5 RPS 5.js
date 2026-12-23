const readline = require('readline'); // Load Node's built-in readline module using assignment (=) to read terminal input

const MAX_MOVES = 10; // Assign (=) constant total number of valid rounds per game
const CHOICES = ['rock', 'paper', 'scissors']; // Assign (=) ordered array of valid moves: 0 = rock, 1 = paper, 2 = scissors
const SHORTCUTS = { r: 'rock', p: 'paper', s: 'scissors' }; // Assign (=) object mapping single-letter shortcuts to full move names
const rl = readline.createInterface({ input: process.stdin, output: process.stdout }); // Create readline interface bound to standard input (stdin) and output (stdout)

rl.on('close', () => process.exit(0)); // Attach 'close' listener via arrow function (=>) to exit cleanly on Ctrl+C or stream close

let pScore = 0, cScore = 0, moves = 0; // Declare and initialize (=) player score, computer score, and completed move count using comma (,)

const ask = () => moves >= MAX_MOVES // Check greater-than-or-equal (>=) to see if all valid rounds are finished
    ? (console.log(`\nFinal Score — You: ${pScore} | Computer: ${cScore}\nResult: ${pScore > cScore ? 'You Won The Game!' : cScore > pScore ? 'You Lost The Game!' : 'Game Tied!'}`), rl.close()) // Use ternary (?:), greater-than (>), and comma (,) to print final result and close readline
    : rl.question(`\n[Move ${moves + 1}/${MAX_MOVES}] Choose (R)ock, (P)aper, or (S)cissors: `, (input) => { // Otherwise use addition (+) for 1-based round number and prompt user asynchronously
        const cleaned = input.trim().toLowerCase(); // Trim whitespace and lowercase input, then assign (=) to cleaned
        const move = SHORTCUTS[cleaned] || (cleaned === 'rock' || cleaned === 'paper' || cleaned === 'scissors' ? cleaned : null); // Match shortcut or strict equality (===) with logical OR (||) and ternary (?:), defaulting to null
        const pIdx = move === 'rock' ? 0 : move === 'paper' ? 1 : move === 'scissors' ? 2 : -1; // Map move to index 0, 1, or 2 via strict equality (===) and ternary (?:), or -1 if invalid

        if (pIdx < 0) return console.log('Invalid move. Type R, P, S, or rock, paper, scissors.'), ask(); // Check less-than (< 0) for invalid input, log warning, and re-prompt via comma (,) operator

        const cIdx = (Math.random() * CHOICES.length) | 0; // Multiply (*) random float by choice count and truncate to integer with bitwise OR (| 0)
        const code = (pIdx - cIdx + CHOICES.length) % CHOICES.length; // Subtract (-), add (+), and modulo (%) to get 0 = tie, 1 = player win, 2 = computer win

        moves += 1; // Increment moves by 1 using addition assignment (+=)
        pScore += (code === 1) * 1; // Add 1 to player score via (+=) when strict equality (===) is true (1 * 1 = 1, else 0)
        cScore += (code === 2) * 1; // Add 1 to computer score via (+=) when strict equality (===) is true (1 * 1 = 1, else 0)

        console.log(code === 0 ? `Tie! Both chose ${CHOICES[pIdx]}.` : code === 1 ? `You won! ${CHOICES[pIdx]} beats ${CHOICES[cIdx]}.` : `Computer won! ${CHOICES[cIdx]} beats ${CHOICES[pIdx]}.`); // Pick round message using strict equality (===) and nested ternary (?:) operators
        console.log(`Score — You: ${pScore}, Computer: ${cScore}, Moves left: ${MAX_MOVES - moves}`); // Print live scoreboard using subtraction (-) for remaining moves
        ask(); // Immediately queue next round with zero artificial delay
    }); // Close rl.question callback function

ask(); // Start the game loop on the first round