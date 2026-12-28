const readline = require("readline"); // Load Node's built-in readline module and assign it to readline via =; JS operators: = (assignment).
const io = readline.createInterface({ input: process.stdin, output: process.stdout }); // Create a terminal input/output interface using standard input and output streams; JS operators: = (assignment), . (member access).
const moveMap = { r: 0, p: 1, s: 2 }; // Map r, p, and s characters to numeric codes 0, 1, and 2; JS operator: = (assignment).
const nameMap = { 0: "Rock", 1: "Paper", 2: "Scissors" }; // Map numeric codes 0, 1, and 2 back to move names; JS operator: = (assignment).
let totalMoves = 10, movesPlayed = 0, playerScore = 0, cpuScore = 0; // Initialize target move count and starting move/score counters; JS operators: = (assignment), , (comma).

const playRound = (rawInput) => { // Define the round handler arrow function taking rawInput; JS operators: = (assignment), => (arrow function syntax).
    const cleanKey = rawInput.trim().toLowerCase(), userChoice = moveMap[cleanKey]; // Trim and lowercase input, then look up its move number; JS operators: . (member access), = (assignment), , (comma), [] (computed member access).
    const rawCpu = (Math.random() * 3) % 3; // Draw a single random value in [0, 3) for this round; JS operators: = (assignment), . (member access), * (multiplication), % (remainder).
    const cpuChoice = rawCpu - (rawCpu % 1); // Strip the fractional part to get an integer 0, 1, or 2; JS operators: = (assignment), - (subtraction), % (remainder).
    const delta = (userChoice - cpuChoice + 3) % 3; // Compute circular move difference modulo 3 (0 = draw, 1 = win, 2 = loss); JS operators: = (assignment), - (subtraction), + (addition), % (remainder).
    const isDraw = delta === 0, isWin = delta === 1, isLoss = delta === 2; // Evaluate draw, win, and loss flags using strict equality; JS operators: = (assignment), === (strict equality), , (comma).
    playerScore = playerScore + (isWin && 1 || 0); cpuScore = cpuScore + (isLoss && 1 || 0); movesPlayed = movesPlayed + 1; // Increment player score, CPU score, and played move counter; JS operators: = (assignment), + (addition), && (logical AND), || (logical OR).
    const outcomeLabel = (isDraw && "Draw") || (isWin && "You Win") || (isLoss && "CPU Wins") || "Invalid move"; // Select the outcome label based on round flags or invalid input; JS operators: = (assignment), && (logical AND), || (logical OR).
    const userText = nameMap[userChoice] || cleanKey, cpuText = nameMap[cpuChoice] || "Unknown"; // Resolve display names for player and CPU moves; JS operators: = (assignment), [] (computed member access), || (logical OR), , (comma).
    console.log("Move " + movesPlayed + "/" + totalMoves + " | You: " + userText + " | CPU: " + cpuText + " -> " + outcomeLabel + " | Score " + playerScore + "-" + cpuScore); // Print the round progress, moves, outcome, and running score; JS operators: . (member access), + (addition / string concatenation).
    const keepPlaying = (totalMoves - movesPlayed) !== 0; // Check whether moves still remain before reaching totalMoves; JS operators: = (assignment), - (subtraction), !== (strict inequality).
    keepPlaying && io.question("Enter r, p, or s: ", playRound); // Prompt for the next round while moves remain; JS operators: && (logical AND), . (member access).
    keepPlaying || (console.log("Game over after " + movesPlayed + " moves! Final Score - You: " + playerScore + " | CPU: " + cpuScore), io.close()); // Print final score and close the interface once all moves finish; JS operators: || (logical OR), , (comma), + (addition / string concatenation), . (member access).
};

console.log("Rock Paper Scissors (10 moves) - type r (Rock), p (Paper), or s (Scissors)"); // Print initial game instructions to the console; JS operator: . (member access).
io.question("Enter r, p, or s: ", playRound); // Ask for the first move and pass playRound as the callback; JS operator: . (member access).