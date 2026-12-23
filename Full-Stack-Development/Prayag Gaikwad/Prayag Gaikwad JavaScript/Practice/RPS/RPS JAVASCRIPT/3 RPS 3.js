const readline = require('readline'); // Load Node's built-in readline module to read input from the terminal

const MAX_MOVES = 10; // Set the total number of valid rounds in one game
const CHOICES = ['rock', 'paper', 'scissors']; // List of valid choices in order: 0 = rock, 1 = paper, 2 = scissors

const SHORTCUTS = { // Map single-letter shortcuts to full choice names
    r: 'rock', // 'r' means 'rock'
    p: 'paper', // 'p' means 'paper'
    s: 'scissors' // 's' means 'scissors'
}; // End of SHORTCUTS object

const outcomeCode = (p, c) => (p - c + 3) % 3; // Compute round result: 0 = tie, 1 = player wins, 2 = computer wins

const rl = readline.createInterface({ // Create a readline interface for terminal input and output
    input: process.stdin, // Read keystrokes/lines from standard input (keyboard)
    output: process.stdout // Print prompts and messages to standard output (screen)
}); // End of readline interface setup

let pScore = 0; // Track the player's score starting at 0
let cScore = 0; // Track the computer's score starting at 0
let moves = 0; // Track how many valid moves have been played so far

function normalizeMove(rawInput) { // Convert user input into 'rock', 'paper', 'scissors', or null if invalid
    const cleaned = rawInput.trim().toLowerCase(); // Remove extra spaces and convert text to lowercase
    return SHORTCUTS[cleaned]
        || (cleaned === CHOICES[0] && CHOICES[0])
        || (cleaned === CHOICES[1] && CHOICES[1])
        || (cleaned === CHOICES[2] && CHOICES[2])
        || null; // Return matching move using logical operators, or null if invalid
} // End of normalizeMove function

function moveIndex(move) { // Convert a valid move string into index 0, 1, or 2 using equality operators
    return (move === CHOICES[0] && 0)
        || (move === CHOICES[1] && 1)
        || (move === CHOICES[2] && 2); // Return numeric index for the move
} // End of moveIndex function

function printFinalResult() { // Display the final score and overall winner when all moves are done
    console.log(`\nFinal Score — You: ${pScore} | Computer: ${cScore}`); // Print final scores for both sides
    const outcomeText = pScore > cScore
        ? 'Result: You Won The Game!'
        : (cScore > pScore ? 'Result: You Lost The Game!' : 'Result: Game Tied!'); // Pick final result with ternary operators
    console.log(outcomeText); // Announce the overall game outcome
    rl.close(); // Close the readline interface so the program exits cleanly
} // End of printFinalResult function

function ask() { // Prompt the player for the next move
    const gameOver = moves >= MAX_MOVES; // Check if all moves have been completed
    gameOver && printFinalResult(); // Show final result when game is over
    if (gameOver) return; // Stop prompting once the game ends

    const promptText = `\n[Move ${moves + 1}/${MAX_MOVES}] Choose (R)ock, (P)aper, or (S)cissors: `; // Build prompt showing current round

    rl.question(promptText, (input) => { // Ask the user and run this callback once they press Enter
        const move = normalizeMove(input); // Convert input ('r'/'R'/'rock', etc.) into a standard move

        const isInvalid = move === null; // Check whether input is invalid
        isInvalid && console.log('Invalid move. Type R, P, S, or rock, paper, scissors.'); // Warn user on invalid input
        isInvalid && ask(); // Re-prompt the same round without advancing moves
        if (isInvalid) return; // Exit callback on invalid move

        const pIdx = moveIndex(move); // Get player's index (0, 1, or 2)
        const cIdx = (Math.random() * CHOICES.length) | 0; // Pick random computer index (0, 1, or 2) using bitwise OR truncation
        const code = outcomeCode(pIdx, cIdx); // Calculate who won the round (0, 1, or 2)

        moves += 1; // Increment completed valid moves by 1

        pScore += (code === 1) * 1; // Add 1 to player score only when code is 1
        cScore += (code === 2) * 1; // Add 1 to computer score only when code is 2

        const roundMessage = code === 0
            ? `Tie! Both chose ${CHOICES[pIdx]}.`
            : (code === 1
                ? `You won! ${CHOICES[pIdx]} beats ${CHOICES[cIdx]}.`
                : `Computer won! ${CHOICES[cIdx]} beats ${CHOICES[pIdx]}.`); // Select round message using ternary operators
        console.log(roundMessage); // Print the round outcome message

        console.log(`Score — You: ${pScore}, Computer: ${cScore}, Moves left: ${MAX_MOVES - moves}`); // Show updated scoreboard
        ask(); // Prompt for the next round after this round finishes
    }); // End of rl.question callback
} // End of ask function

ask(); // Start the first round of the game