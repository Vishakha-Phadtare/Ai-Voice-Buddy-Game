document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // STATE & LOCAL STORAGE
    // ----------------------------------------------------
    if (typeof sentenceBuildingLevels === 'undefined' || !sentenceBuildingLevels.length) {
        alert("Failed to load level data!");
        return;
    }

    // Load saved progress or default
    let player = {
        level: parseInt(localStorage.getItem('sb_level')) || 1,
        xp: parseInt(localStorage.getItem('sb_xp')) || 0,
        coins: parseInt(localStorage.getItem('sb_coins')) || 0,
        highestStreak: parseInt(localStorage.getItem('sb_highest_streak')) || 0
    };

    let streak = 0;
    let currentQIdx = 0; // 0 to 9 (10 questions per level)
    let correctInLevel = 0;
    let currentQuestionData = null;
    let firstAttempt = true;
    let hintsUsed = 0;

    // ----------------------------------------------------
    // DOM ELEMENTS
    // ----------------------------------------------------
    const wordBank = document.getElementById('word-bank');
    const sentenceBox = document.getElementById('sentence-box');
    
    // Buttons
    const btnReset = document.getElementById('btn-reset');
    const btnCheck = document.getElementById('btn-check');
    const btnHint = document.getElementById('btn-hint');
    const btnTts = document.getElementById('btn-tts');
    
    // Stats Bar
    const lvlText = document.querySelector('.blue-pill span');
    const streakText = document.querySelector('.orange-pill span');
    const xpText = document.querySelector('.cyan-pill span');
    const coinsText = document.querySelector('.yellow-pill span');
    const diffText = document.querySelector('.green-pill span');
    const progressFill = document.querySelector('.progress-fill');
    
    // Instruction & Feedback
    const instructionText = document.getElementById('instruction-text');
    
    // Modal
    const levelModal = document.getElementById('level-modal');
    const modalLevelTitle = document.getElementById('modal-level-title');
    const modalStars = document.getElementById('modal-stars');
    const modalAccuracy = document.getElementById('modal-accuracy');
    const modalXp = document.getElementById('modal-xp');
    const modalCoins = document.getElementById('modal-coins');
    const btnNextLevel = document.getElementById('btn-next-level');

    // ----------------------------------------------------
    // HELPERS
    // ----------------------------------------------------
    function saveProgress() {
        localStorage.setItem('sb_level', player.level);
        localStorage.setItem('sb_xp', player.xp);
        localStorage.setItem('sb_coins', player.coins);
        if (streak > player.highestStreak) {
            player.highestStreak = streak;
            localStorage.setItem('sb_highest_streak', player.highestStreak);
        }
    }

    function updateStatsUI() {
        lvlText.textContent = `LVL ${player.level} / 1500`;
        streakText.textContent = streak.toString();
        xpText.textContent = player.xp.toString();
        coinsText.textContent = player.coins.toString();
        progressFill.style.width = `${(currentQIdx / 10) * 100}%`;
    }

    function shuffleArray(array) {
        let currentIndex = array.length, randomIndex;
        while (currentIndex != 0) {
            randomIndex = Math.floor(Math.random() * currentIndex);
            currentIndex--;
            [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
        }
        return array;
    }

    // ----------------------------------------------------
    // GAMEPLAY LOGIC
    // ----------------------------------------------------
    function loadQuestion() {
        if (player.level > sentenceBuildingLevels.length) {
            alert("Congratulations! You completed all 1500 levels!");
            return;
        }

        currentQuestionData = sentenceBuildingLevels[player.level - 1][currentQIdx];
        firstAttempt = true;
        hintsUsed = 0;
        
        // Update UI
        updateStatsUI();
        diffText.textContent = currentQuestionData.difficulty;
        instructionText.textContent = "Assemble the correct sentence before moving forward!";
        
        // Reset Buttons
        btnCheck.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i> CHECK ANSWER';
        btnCheck.className = 'btn-primary';
        btnHint.style.display = 'flex';
        btnTts.style.display = 'none';
        
        // Generate words
        wordBank.innerHTML = '';
        sentenceBox.innerHTML = '';
        sentenceBox.classList.remove('error-flash');
        
        const shuffledWords = shuffleArray([...currentQuestionData.words]);
        shuffledWords.forEach(word => {
            const pill = document.createElement('div');
            pill.className = 'word-pill';
            pill.dataset.word = word;
            pill.textContent = word;
            wordBank.appendChild(pill);
        });
    }

    function handleWordClick(e) {
        const pill = e.target;
        if (!pill.classList.contains('word-pill')) return;

        if (pill.parentElement === wordBank) {
            sentenceBox.appendChild(pill);
        } else if (pill.parentElement === sentenceBox) {
            wordBank.appendChild(pill);
        }
    }

    wordBank.addEventListener('click', handleWordClick);
    sentenceBox.addEventListener('click', handleWordClick);

    btnReset.addEventListener('click', () => {
        const wordsInSentence = sentenceBox.querySelectorAll('.word-pill');
        wordsInSentence.forEach(pill => wordBank.appendChild(pill));
        sentenceBox.classList.remove('error-flash');
        instructionText.textContent = "Assemble the correct sentence before moving forward!";
    });

    btnHint.addEventListener('click', () => {
        if (hintsUsed === 0) {
            instructionText.textContent = `💡 Hint: ${currentQuestionData.hint}`;
            hintsUsed++;
        } else {
            if (player.coins >= 5) {
                player.coins -= 5;
                instructionText.textContent = `💡 Explanation: ${currentQuestionData.explanation}`;
                updateStatsUI();
            } else {
                alert("Not enough coins for another hint!");
            }
        }
    });

    btnCheck.addEventListener('click', () => {
        if (btnCheck.classList.contains('success')) {
            // Proceed to next question
            currentQIdx++;
            if (currentQIdx >= 10) {
                showLevelComplete();
            } else {
                loadQuestion();
            }
            return;
        }

        const wordsInSentence = Array.from(sentenceBox.querySelectorAll('.word-pill'));
        if (wordsInSentence.length === 0) return;

        const userSentence = wordsInSentence.map(pill => pill.dataset.word).join(' ');

        if (userSentence === currentQuestionData.correctSentence) {
            // CORRECT
            if ('speechSynthesis' in window) {
                window.speechSynthesis.speak(new SpeechSynthesisUtterance("Correct!"));
            }

            if (firstAttempt) correctInLevel++;
            
            let xpEarned = 10;
            let coinsEarned = 2;
            if (firstAttempt) xpEarned += 5;
            
            streak++;
            if (streak >= 10) xpEarned += 20;
            else if (streak >= 5) xpEarned += 10;
            else if (streak >= 3) xpEarned += 5;

            player.xp += xpEarned;
            player.coins += coinsEarned;
            saveProgress();
            updateStatsUI();

            instructionText.textContent = `✅ Excellent! +${xpEarned} XP`;
            btnCheck.innerHTML = 'NEXT <i class="fa-solid fa-arrow-right"></i>';
            btnCheck.className = 'btn-primary success';
            progressFill.style.backgroundColor = '#10b981';
            
            btnHint.style.display = 'none';
            btnTts.style.display = 'inline-block';
            
        } else {
            // INCORRECT
            if ('speechSynthesis' in window) {
                window.speechSynthesis.speak(new SpeechSynthesisUtterance("Incorrect, try again."));
            }

            firstAttempt = false;
            streak = 0;
            updateStatsUI();
            sentenceBox.classList.add('error-flash');
            setTimeout(() => sentenceBox.classList.remove('error-flash'), 500);
            instructionText.textContent = "❌ Not quite! Try arranging the words again.";
        }
    });

    // ----------------------------------------------------
    // VOICE & TTS
    // ----------------------------------------------------
    btnTts.addEventListener('click', () => {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(currentQuestionData.correctSentence);
            window.speechSynthesis.speak(utterance);
        }
    });

    // ----------------------------------------------------
    // LEVEL COMPLETE
    // ----------------------------------------------------
    function showLevelComplete() {
        progressFill.style.width = '100%';
        modalLevelTitle.textContent = `Level ${player.level} Completed`;
        
        const accuracy = Math.round((correctInLevel / 10) * 100);
        modalAccuracy.textContent = `${accuracy}%`;
        
        // Stars
        let starsHTML = '';
        if (accuracy >= 90) starsHTML = '<i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>';
        else if (accuracy >= 70) starsHTML = '<i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-regular fa-star"></i>';
        else if (accuracy >= 50) starsHTML = '<i class="fa-solid fa-star"></i><i class="fa-regular fa-star"></i><i class="fa-regular fa-star"></i>';
        else starsHTML = '<i class="fa-regular fa-star"></i><i class="fa-regular fa-star"></i><i class="fa-regular fa-star"></i>';
        modalStars.innerHTML = starsHTML;

        // Arbitrary visual rewards for modal
        modalXp.textContent = `+${correctInLevel * 10}`; 
        modalCoins.textContent = `+${correctInLevel * 2}`;
        
        levelModal.classList.remove('hidden');
    }

    btnNextLevel.addEventListener('click', () => {
        levelModal.classList.add('hidden');
        player.level++;
        currentQIdx = 0;
        correctInLevel = 0;
        saveProgress();
        loadQuestion();
    });

    // START
    loadQuestion();
});
