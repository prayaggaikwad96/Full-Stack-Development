// Create a readline interface to read user input from the terminal and print output to the console.
const rl = require('readline').createInterface({ input: process.stdin, output: process.stdout });
// Store valid move names in an array indexed 0, 1, 2 to match numeric move IDs.
const moves = ['rock', 'paper', 'scissors'];
// Map short and full move strings to numeric indices (0 = rock, 1 = paper, 2 = scissors).
const map = { r: 0, p: 1, s: 2, rock: 0, paper: 1, scissors: 2 };
// Initialize counters for completed rounds, player score, and bot score.
let round = 0, you = 0, bot = 0;

// Define a helper function to prompt the user to replay after a 10-round match ends.
const askReplay = () => rl.question('\nPlay again? (y/n): ', (ans) => {
    // Normalize the replay answer by trimming whitespace and converting to lowercase.
    const c = ans.trim().toLowerCase();
    // Reset all counters to 0 and start a new match if the user enters 'y' or 'yes'.
    if (c === 'y' || c === 'yes') { round = you = bot = 0; return play(); }
    // Close the readline interface and exit the prompt loop if the user enters 'n' or 'no'.
    if (c === 'n' || c === 'no') return rl.close();
    // Warn the user when the replay input is neither affirmative nor negative.
    console.log('Please enter y or n.');
    // Recursively call askReplay() to prompt again until a valid answer is given.
    askReplay();
});

// Define the main recursive game loop function that runs one round per call.
const play = () => {
    // Check if all 10 rounds have been played.
    if (round === 10) {
        // Determine the overall match outcome based on final scores.
        const outcome = you > bot ? 'You win!' : you < bot ? 'Bot wins!' : 'Tie!';
        // Print the final scoreline and overall winner or tie message.
        console.log(`\nFinal: You ${you} - ${bot} Bot | ${outcome}`);
        // Ask the user whether to play another 10-round match and exit play().
        return askReplay();
    }
    // Prompt the user for their move in the current round (displayed as 1-indexed).
    rl.question(`\nRound ${round + 1}/10 (r/p/s): `, (ans) => {
        // Look up the normalized input in `map` to get the player's numeric move (0, 1, 2, or undefined).
        const p = map[ans.trim().toLowerCase()];
        // If input is not recognized, show an error and re-run play() without incrementing `round`.
        if (p === undefined) { console.log('Invalid input. Use r, p, or s.'); return play(); }
        // Generate a random integer from 0 to 2 for the bot's move.
        const c = Math.floor(Math.random() * 3);
        // Compute modular difference `(p - c + 3) % 3`: 0 = tie, 1 = player win, 2 = bot win.
        const diff = (p - c + 3) % 3;
        // Increment the completed round counter now that a valid move was made.
        round++;
        // Handle a player win (`diff === 1`) and increment `you`.
        if (diff === 1) { you++; console.log(`You win! ${moves[p]} beats ${moves[c]}.`); }
        // Handle a bot win (`diff === 2`) and increment `bot`.
        else if (diff === 2) { bot++; console.log(`Bot wins! ${moves[c]} beats ${moves[p]}.`); }
        // Handle a tie (`diff === 0`) when both picked the same move.
        else console.log(`Tie! Both picked ${moves[p]}.`);
        // Print the running scoreboard after the round.
        console.log(`Score — You: ${you} | Bot: ${bot}`);
        // Recursively invoke play() to start the next round.
        play();
    });
};

// Start the game by invoking play() for the first time.
play();