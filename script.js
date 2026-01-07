// Game State
let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 15;
let timerInterval;
let isAnswered = false; // Prevent multiple clicks

// DOM Elements
const startScreen = document.getElementById('start-screen');
const gameScreen = document.getElementById('game-screen');
const resultScreen = document.getElementById('result-screen');

const progressBar = document.getElementById('progress-bar');
const timerDisplay = document.getElementById('timer');
const scoreDisplay = document.getElementById('score-display');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');

const finalScoreValue = document.getElementById('final-score-value');
const finalMessage = document.getElementById('final-message');

// Sounds (Optional placeholders, but good for structure)
// const correctSound = new Audio('path/to/sound.mp3'); 

// Initialize
document.getElementById('start-btn').addEventListener('click', startGame);
document.getElementById('restart-btn').addEventListener('click', initGame);
document.getElementById('share-btn').addEventListener('click', shareScore);

function initGame() {
    currentQuestionIndex = 0;
    score = 0;
    resultScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
}

function startGame() {
    startScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    currentQuestionIndex = 0;
    score = 0;
    loadQuestion();
}

function loadQuestion() {
    resetState();

    if (currentQuestionIndex >= window.questions.length) {
        endGame();
        return;
    }

    const currentQuestion = window.questions[currentQuestionIndex];
    questionText.innerText = currentQuestion.question;

    // Update UI Stats
    scoreDisplay.innerText = `Score: ${score}`;
    const progress = ((currentQuestionIndex) / window.questions.length) * 100;
    progressBar.style.width = `${progress}%`;

    // Create Options
    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.innerText = option;
        button.classList.add('option-btn');
        button.onclick = () => checkAnswer(index, button);
        optionsContainer.appendChild(button);
    });

    // Start Timer
    startTimer();
}

function resetState() {
    clearInterval(timerInterval);
    timeLeft = 15;
    timerDisplay.innerText = timeLeft;
    optionsContainer.innerHTML = '';
    isAnswered = false;
    document.body.style.backgroundColor = ''; // Reset if we did any flash effect
}

function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        timerDisplay.innerText = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleTimeOut();
        }
    }, 1000);
}

function handleTimeOut() {
    // Treat as incorrect
    revealCorrectAnswer();
    setTimeout(() => {
        currentQuestionIndex++;
        loadQuestion();
    }, 2000);
}

function checkAnswer(selectedIndex, selectedButton) {
    if (isAnswered) return;
    isAnswered = true;
    clearInterval(timerInterval);

    const currentQuestion = window.questions[currentQuestionIndex];
    const correctIndex = currentQuestion.answer;

    if (selectedIndex === correctIndex) {
        score++;
        selectedButton.classList.add('correct');
    } else {
        selectedButton.classList.add('incorrect');
    }

    // Always show correct answer
    revealCorrectAnswer();

    setTimeout(() => {
        currentQuestionIndex++;
        loadQuestion();
    }, 1500);
}

function revealCorrectAnswer() {
    const currentQuestion = window.questions[currentQuestionIndex];
    const buttons = optionsContainer.querySelectorAll('.option-btn');
    const correctIndex = currentQuestion.answer;

    buttons.forEach((btn, index) => {
        btn.disabled = true; // Disable all
        if (index === correctIndex) {
            btn.classList.add('correct');
        }
    });
}

function endGame() {
    gameScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');

    finalScoreValue.innerText = score;

    // Dynamic Message
    const percentage = (score / window.questions.length) * 100;
    if (percentage === 100) {
        finalMessage.innerText = "INVINCIBLE! Truly World Class.";
        createConfetti(); // Bonus if we had confetti lib, but text is fine
    } else if (percentage >= 80) {
        finalMessage.innerText = "Champions League Level! Top Performance.";
    } else if (percentage >= 50) {
        finalMessage.innerText = "Mid-table finish. Good effort!";
    } else {
        finalMessage.innerText = "Relegation Form. Time to hit the training ground.";
    }
}

async function shareScore() {
    const text = `I scored ${score}/${window.questions.length} on the Arsenal Quiz! Can you beat me? #COYG`;

    if (navigator.share) {
        try {
            await navigator.share({
                title: 'Arsenal Quiz Score',
                text: text,
                url: window.location.href
            });
        } catch (err) {
            console.log('Share failed:', err);
            clipboardCopy(text);
        }
    } else {
        clipboardCopy(text);
    }
}

function clipboardCopy(text) {
    navigator.clipboard.writeText(text).then(() => {
        const btn = document.getElementById('share-btn');
        const originalText = btn.innerText;
        btn.innerText = "Copied!";
        setTimeout(() => {
            btn.innerText = originalText;
        }, 2000);
    });
}
