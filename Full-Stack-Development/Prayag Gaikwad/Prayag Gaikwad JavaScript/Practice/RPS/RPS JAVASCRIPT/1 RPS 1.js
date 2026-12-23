const MAX_MOVES = 10;
const CHOICES = ['rock', 'paper', 'scissors'];

const initGame = () => {
    let playerScore = 0;
    let computerScore = 0;
    let movesUsed = 0;
    let gameEnded = false;

    const choiceButtons = Array.from(document.querySelectorAll('.choice-btn'));
    const playerScoreEl = document.querySelector('.p-count');
    const computerScoreEl = document.querySelector('.c-count');
    const movePromptEl = document.querySelector('.move');
    const movesLeftEl = document.querySelector('.movesleft');
    const resultEl = document.querySelector('.result');
    const reloadBtn = document.querySelector('.reload');

    const formatMove = (move) => move.charAt(0).toUpperCase() + move.slice(1);

    const updateUI = () => {
        playerScoreEl.textContent = String(playerScore);
        computerScoreEl.textContent = String(computerScore);
        movesLeftEl.textContent = `Moves Left: ${MAX_MOVES - movesUsed}`;
    };

    const decideWinner = (playerMove, computerMove) => {
        if (playerMove === computerMove) {
            return 'tie';
        }
        if (
            (playerMove === 'rock' && computerMove === 'scissors') ||
            (playerMove === 'paper' && computerMove === 'rock') ||
            (playerMove === 'scissors' && computerMove === 'paper')
        ) {
            return 'player';
        }
        return 'computer';
    };

    const finishGame = () => {
        gameEnded = true;
        choiceButtons.forEach((btn) => {
            btn.style.display = 'none';
        });
        movesLeftEl.style.display = 'none';
        movePromptEl.textContent = 'Game Over!';
        resultEl.style.fontSize = '1.75rem';

        if (playerScore > computerScore) {
            resultEl.textContent = 'You Won The Game!';
            resultEl.style.color = '#86efac';
        } else if (computerScore > playerScore) {
            resultEl.textContent = 'You Lost The Game!';
            resultEl.style.color = '#fca5a5';
        } else {
            resultEl.textContent = 'Game Tied!';
            resultEl.style.color = '#fef08a';
        }

        reloadBtn.style.display = 'inline-block';
    };

    const playRound = (playerMove) => {
        if (gameEnded || !CHOICES.includes(playerMove)) {
            return;
        }

        movesUsed += 1;
        const randomIndex = Math.floor(Math.random() * CHOICES.length);
        const computerMove = CHOICES[randomIndex];
        const outcome = decideWinner(playerMove, computerMove);

        if (outcome === 'tie') {
            resultEl.textContent = `Tie! Both picked ${formatMove(playerMove)}.`;
            resultEl.style.color = '#fef08a';
        } else if (outcome === 'player') {
            playerScore += 1;
            resultEl.textContent = `You Won! ${formatMove(playerMove)} beats ${formatMove(computerMove)}.`;
            resultEl.style.color = '#86efac';
        } else {
            computerScore += 1;
            resultEl.textContent = `Computer Won! ${formatMove(computerMove)} beats ${formatMove(playerMove)}.`;
            resultEl.style.color = '#fca5a5';
        }

        updateUI();

        if (movesUsed >= MAX_MOVES) {
            finishGame();
        }
    };

    const restartGame = () => {
        playerScore = 0;
        computerScore = 0;
        movesUsed = 0;
        gameEnded = false;

        movePromptEl.textContent = 'Choose your move';
        movesLeftEl.style.display = 'inline-block';
        resultEl.textContent = '';
        resultEl.style.fontSize = '1.2rem';
        resultEl.style.color = '#ffffff';
        reloadBtn.style.display = 'none';

        choiceButtons.forEach((btn) => {
            btn.style.display = 'inline-block';
        });

        updateUI();
    };

    choiceButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            playRound(btn.dataset.move);
        });
    });

    reloadBtn.addEventListener('click', restartGame);
    updateUI();
};

initGame();