// Questions are now loaded globally from questions.js
let currentQuestionIndex = 0;
let xp = 100; // Starting XP from screenshot
let coins = 250; // Starting Coins from screenshot
let streak = 3;
let canAnswer = true;
let totalCorrect = 0;
let xpGained = 0;
let coinsGained = 0;

const incorrectSentenceEl = document.getElementById('incorrect-sentence');
const optionsGridEl = document.getElementById('options-grid');
const feedbackBox = document.getElementById('feedback-box');
const feedbackTitle = document.getElementById('feedback-title');
const feedbackExplanation = document.getElementById('feedback-explanation');
const nextBtn = document.getElementById('next-btn');
const roundValueEl = document.getElementById('round-value');
const xpValEl = document.getElementById('xp-val');
const coinValEl = document.getElementById('coin-val');

function initGame() {
    loadQuestion();
    nextBtn.addEventListener('click', nextQuestion);
    document.getElementById('quit-btn').addEventListener('click', showScoreScreen);
    document.getElementById('btn-play-again').addEventListener('click', playAgain);
}

function loadQuestion() {
    canAnswer = true;
    const question = questions[currentQuestionIndex];
    
    // Highlight the error word
    const sentenceParts = question.incorrectFull.split(question.errorWord);
    incorrectSentenceEl.innerHTML = `${sentenceParts[0]}<span class="error-word">${question.errorWord}</span>${sentenceParts[1]}`;
    
    roundValueEl.textContent = `${currentQuestionIndex + 1} / ${questions.length}`;
    
    optionsGridEl.innerHTML = '';
    feedbackBox.classList.add('hidden');
    nextBtn.classList.add('hidden');
    
    const letters = ['A', 'B', 'C', 'D'];
    
    question.options.forEach((opt, idx) => {
        const btn = document.createElement('div');
        btn.className = 'option-btn';
        btn.innerHTML = `
            <div class="option-letter">${letters[idx]}</div> 
            <div class="option-text">${opt}</div>
            <div class="option-status-icon"><i class="fa-solid fa-check"></i></div>
        `;
        btn.onclick = () => selectOption(idx, btn);
        optionsGridEl.appendChild(btn);
    });
}

function selectOption(selectedIndex, btnElement) {
    if (!canAnswer) return;
    canAnswer = false;
    
    const question = questions[currentQuestionIndex];
    const isCorrect = selectedIndex === question.correctIndex;
    
    const allBtns = optionsGridEl.querySelectorAll('.option-btn');
    
    // Show correct and incorrect states
    allBtns.forEach((btn, idx) => {
        if (idx === question.correctIndex) {
            btn.classList.add('selected-correct');
        } else if (idx === selectedIndex && !isCorrect) {
            btn.classList.add('selected-incorrect');
        }
        btn.style.pointerEvents = 'none';
    });
    
    if (isCorrect) {
        xp += 20;
        coins += 10;
        xpGained += 20;
        coinsGained += 10;
        streak += 1;
        totalCorrect += 1;
        feedbackTitle.innerHTML = `Excellent! That's correct! 🎉`;
        feedbackTitle.className = 'text-green';
        feedbackBox.className = 'feedback-box neon-green-border';
        document.querySelector('.feedback-icon-large').innerHTML = '🏆';
        document.querySelector('.reward-xp').innerHTML = `+20 <i class="fa-solid fa-star"></i> XP`;
        document.querySelector('.reward-coins').innerHTML = `+10 🪙 Coins`;
    } else {
        streak = 0;
        feedbackTitle.innerHTML = `Not quite right!`;
        feedbackTitle.className = 'text-red';
        feedbackBox.className = 'feedback-box neon-pink-border';
        document.querySelector('.feedback-icon-large').innerHTML = '❌';
        document.querySelector('.reward-xp').innerHTML = `+0 <i class="fa-solid fa-star"></i> XP`;
        document.querySelector('.reward-coins').innerHTML = `+0 🪙 Coins`;
    }
    
    xpValEl.textContent = xp;
    coinValEl.textContent = coins;
    document.querySelector('.streak-text strong').textContent = streak;
    
    feedbackExplanation.textContent = question.explanation;
    
    feedbackBox.classList.remove('hidden');
    nextBtn.classList.remove('hidden');
    
    if (currentQuestionIndex === questions.length - 1) {
        nextBtn.innerHTML = `FINISH GAME <i class="fa-solid fa-flag-checkered"></i>`;
    }
}

function nextQuestion() {
    if (currentQuestionIndex === questions.length - 1) {
        showScoreScreen();
        return;
    }
    currentQuestionIndex++;
    loadQuestion();
}

function showScoreScreen() {
    document.querySelector('.main-grid-grammar').classList.add('hidden');
    document.querySelector('.top-bar').classList.add('hidden');
    
    const scoreScreen = document.getElementById('score-screen');
    scoreScreen.classList.remove('hidden');
    
    document.getElementById('final-correct').textContent = totalCorrect;
    document.getElementById('total-questions').textContent = questions.length;
    document.getElementById('final-xp').textContent = xpGained;
    document.getElementById('final-coins').textContent = coinsGained;
    
    // Animate circle
    const percentage = Math.round((totalCorrect / questions.length) * 100);
    document.getElementById('score-percentage').textContent = percentage + '%';
    setTimeout(() => {
        document.getElementById('score-circle-fill').style.strokeDasharray = `${percentage}, 100`;
    }, 100);
}

function playAgain() {
    currentQuestionIndex = 0;
    totalCorrect = 0;
    xpGained = 0;
    coinsGained = 0;
    streak = 0;
    document.querySelector('.streak-text strong').textContent = streak;
    document.getElementById('score-circle-fill').style.strokeDasharray = `0, 100`;
    
    document.getElementById('score-screen').classList.add('hidden');
    document.querySelector('.main-grid-grammar').classList.remove('hidden');
    document.querySelector('.top-bar').classList.remove('hidden');
    
    loadQuestion();
}

window.addEventListener('DOMContentLoaded', initGame);
