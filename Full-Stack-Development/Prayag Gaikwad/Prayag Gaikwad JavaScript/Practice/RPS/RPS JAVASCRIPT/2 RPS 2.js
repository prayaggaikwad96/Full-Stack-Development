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
    if (SHORTCUTS[cleaned]) { // Check if the cleaned input matches 'r', 'p', or 's'
        return SHORTCUTS[cleaned]; // Return the matching full word ('rock', 'paper', or 'scissors')
    } // End of shortcut check
    if (CHOICES.includes(cleaned)) { // Check if the cleaned input is already a valid full word
        return cleaned; // Return the valid choice word
    } // End of full-word check
    return null; // Return null when input is not a valid move
} // End of normalizeMove function

function printFinalResult() { // Display the final score and overall winner when all moves are done
    console.log(`\nFinal Score — You: ${pScore} | Computer: ${cScore}`); // Print final scores for both sides
    if (pScore > cScore) { // Check if the player has more points than the computer
        console.log('Result: You Won The Game!'); // Announce player victory
    } else if (cScore > pScore) { // Check if the computer has more points than the player
        console.log('Result: You Lost The Game!'); // Announce computer victory
    } else { // Otherwise, both scores must be equal
        console.log('Result: Game Tied!'); // Announce a tie game
    } // End of winner check
    rl.close(); // Close the readline interface so the program exits cleanly
} // End of printFinalResult function

function ask() { // Prompt the player for the next move
    if (moves >= MAX_MOVES) { // Stop asking once the maximum number of moves is reached
        printFinalResult(); // Show the final result and close the game
        return; // Exit the ask function early
    } // End of max-moves check

    const promptText = `\n[Move ${moves + 1}/${MAX_MOVES}] Choose (R)ock, (P)aper, or (S)cissors: `; // Build prompt showing current round

    rl.question(promptText, (input) => { // Ask the user and run this callback once they press Enter
        const move = normalizeMove(input); // Convert input ('r'/'R'/'rock', etc.) into a standard move

        if (!move) { // Check if the input was invalid
            console.log('Invalid move. Type R, P, S, or rock, paper, scissors.'); // Warn the user without counting a move
            ask(); // Ask the same round again
            return; // Stop processing this invalid turn
        } // End of invalid-input check

        const pIdx = CHOICES.indexOf(move); // Get player's index (0, 1, or 2)
        const cIdx = Math.floor(Math.random() * CHOICES.length); // Pick a random computer index (0, 1, or 2)
        const code = outcomeCode(pIdx, cIdx); // Calculate who won the round (0, 1, or 2)

        moves += 1; // Increment completed valid moves by 1

        if (code === 0) { // Check if both chose the same move
            console.log(`Tie! Both chose ${CHOICES[pIdx]}.`); // Print tie message
        } else if (code === 1) { // Check if the player won the round
            pScore += 1; // Add 1 point to player's score
            console.log(`You won! ${CHOICES[pIdx]} beats ${CHOICES[cIdx]}.`); // Print player win message
        } else { // Otherwise, the computer won the round
            cScore += 1; // Add 1 point to computer's score
            console.log(`Computer won! ${CHOICES[cIdx]} beats ${CHOICES[pIdx]}.`); // Print computer win message
        } // End of round outcome handling

        console.log(`Score — You: ${pScore}, Computer: ${cScore}, Moves left: ${MAX_MOVES - moves}`); // Show updated scoreboard
        ask(); // Prompt for the next round after this round finishes
    }); // End of rl.question callback
} // End of ask function

ask(); // Start the first round of the game