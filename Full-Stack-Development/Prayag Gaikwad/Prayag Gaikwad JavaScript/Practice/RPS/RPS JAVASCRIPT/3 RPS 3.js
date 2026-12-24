// Import Node's readline module and create a terminal interface connected to standard input and output
const readline = require('readline').createInterface({ input: process.stdin, output: process.stdout });

// Store the three valid moves in an array (0: rock, 1: paper, 2: scissors)
const moves = ['rock', 'paper', 'scissors'];

// Map single-letter shortcuts and full move names to their index in `moves`
const map = { r: 0, p: 1, s: 2, rock: 0, paper: 1, scissors: 2 };

// Initialize counters for completed rounds, player score, and bot score
let round = 0, you = 0, bot = 0;

// Prompt the user to replay or exit using IIFEs and ternary/logical operators
const askReplay = () => readline.question('\nPlay again? (y/n): ', (ans) => (
    // Normalize the user's reply and pass it into an IIFE parameter `choice`
    (choice => choice === 'y' || choice === 'yes'
        // Reset state using comma operator and start a fresh match
        ? (round = 0, you = 0, bot = 0, play())
        // Close the readline interface if the user declines
        : choice === 'n' || choice === 'no'
            ? readline.close()
            // Warn on invalid input and re-prompt
            : (console.log('Please enter y or n.'), askReplay())
    )(ans.trim().toLowerCase())
));

// Play up to 10 rounds, then announce the final result and ask to replay
const play = () => round === 10
    ? (
        // Print final score and compare `you` vs `bot` using ternary operators
        console.log(`\nFinal: You ${you} - ${bot} Bot | ${you > bot ? 'You win!' : you < bot ? 'Bot wins!' : 'Tie!'}`),
        // Prompt for replay after the final round
        askReplay()
    )
    // Ask for the current round's move (1 through 10)
    : readline.question(`\nRound ${round + 1}/10 (r/p/s): `, (ans) => (
        // Look up the normalized input in `map` and bind it to `p` (`undefined` if invalid)
        (p => p === undefined
            // Reject invalid input and repeat the current round without incrementing `round`
            ? (console.log('Invalid input. Use r, p, or s.'), play())
            // Bind a single random bot move (0, 1, or 2) to `c` for both display and scoring
            : (c => (
                // Compute modular difference `diff` (0: tie, 1: player win, 2: bot win)
                (diff => (
                    // Increment completed round count using postfix increment
                    round++,
                    // Update score and print round result based on `diff`
                    diff === 1
                        ? (you++, console.log(`You win! ${moves[p]} beats ${moves[c]}.`))
                        : diff === 2
                            ? (bot++, console.log(`Bot wins! ${moves[c]} beats ${moves[p]}.`))
                            : console.log(`Tie! Both picked ${moves[p]}.`),
                    // Print the running scoreboard
                    console.log(`Score — You: ${you} | Bot: ${bot}`),
                    // Continue to the next round
                    play()
                ))((p - c + 3) % 3)
            ))(Math.floor(Math.random() * 3))
        )(map[ans.trim().toLowerCase()])
    ));

// Invoke `play()` to begin Round 1
play();