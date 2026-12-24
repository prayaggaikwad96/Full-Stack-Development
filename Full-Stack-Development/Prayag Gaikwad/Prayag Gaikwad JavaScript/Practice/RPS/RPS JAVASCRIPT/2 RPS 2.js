const readline = require('readline').createInterface({ input: process.stdin, output: process.stdout }); // Create a terminal input/output interface using Node's built-in readline module
const moves = ['rock', 'paper', 'scissors']; // Store valid choices in an array (0: rock, 1: paper, 2: scissors)
const map = { r: 0, p: 1, s: 2, rock: 0, paper: 1, scissors: 2 }; // Map shortcuts and full words to their array index
let round = 0, you = 0, bot = 0; // Track completed rounds, your score, and the computer's score

function askReplay() { // Define helper function to ask if the player wants another 10-round match
    readline.question('\nPlay again? (y/n): ', (ans) => { // Prompt the user for a replay answer
        const choice = ans.trim().toLowerCase(); // Trim spaces and convert input to lowercase
        if (choice === 'y' || choice === 'yes') { // Check if the user wants to play again
            round = 0; // Reset completed round count to 0
            you = 0; // Reset player score to 0
            bot = 0; // Reset computer score to 0
            return play(); // Restart the game loop and exit askReplay
        } // End positive replay branch
        if (choice === 'n' || choice === 'no') { // Check if the user wants to quit
            return readline.close(); // Close the readline interface and exit the program
        } // End quit branch
        console.log('Please enter y or n.'); // Warn if input is neither yes nor no
        askReplay(); // Ask again until a valid yes/no answer is given
    }); // End the replay question callback
} // End the askReplay function

function play() { // Define the function that runs each round
    if (round === 10) { // Stop after 10 valid rounds
        console.log(`\nFinal: You ${you} - ${bot} Bot | ${you > bot ? 'You win!' : you < bot ? 'Bot wins!' : 'Tie!'}`); // Print final score and overall winner
        return askReplay(); // Ask to play again instead of closing immediately
    } // End the 10-round check
    readline.question(`\nRound ${round + 1}/10 (r/p/s): `, (ans) => { // Prompt the user for the current round number
        const p = map[ans.trim().toLowerCase()]; // Clean the input and look up its index (undefined if invalid)
        if (p === undefined) return console.log('Invalid input. Use r, p, or s.'), play(); // Reject invalid inputs and retry the same round
        const c = Math.floor(Math.random() * 3); // Pick a random index (0, 1, or 2) for the computer
        const diff = (p - c + 3) % 3; // Compute round outcome: 0 = tie, 1 = player win, 2 = bot win
        round++; // Increment the valid round counter
        if (diff === 1) { you++; console.log(`You win! ${moves[p]} beats ${moves[c]}.`); } // Award point to player on a win
        else if (diff === 2) { bot++; console.log(`Bot wins! ${moves[c]} beats ${moves[p]}.`); } // Award point to computer on a loss
        else console.log(`Tie! Both picked ${moves[p]}.`); // Handle a draw
        console.log(`Score — You: ${you} | Bot: ${bot}`); // Display the updated scoreboard
        play(); // Run the next round
    }); // End the question callback
} // End the play function

play(); // Start the game