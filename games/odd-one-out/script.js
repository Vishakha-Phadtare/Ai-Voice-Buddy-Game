document.addEventListener('DOMContentLoaded', () => {
    // Check if questions are loaded
    if (typeof oddOneOutQuestions === 'undefined' || !oddOneOutQuestions.length) {
        alert("Failed to load questions data!");
        return;
    }

    let currentLevel = parseInt(localStorage.getItem('oddOneOutLevel')) || 1;
    let selectedOption = null;
    let xp = parseInt(localStorage.getItem('oddOneOutXp')) || 135; // Starting baseline
    let coins = parseInt(localStorage.getItem('oddOneOutCoins')) || 420; // Starting baseline
    let score = parseInt(localStorage.getItem('oddOneOutScore')) || 0;

    const optionsGrid = document.getElementById('options-grid');
    const confirmBtn = document.getElementById('confirm-btn');
    const nextBtn = document.getElementById('next-btn');
    const feedbackSection = document.getElementById('feedback-section');
    const feedbackTitle = document.getElementById('feedback-title');
    const feedbackDesc = document.getElementById('feedback-desc');
    const actionSection = document.querySelector('.action-section');
    
    // Header elements
    const levelLabel = document.querySelector('.level-label');
    const subTitle = document.querySelector('.sub-title');
    const difficultyBadge = document.querySelector('.difficulty-badge');
    
    // Stats elements
    const scoreDisplay = document.getElementById('score-display');
    const xpDisplay = document.getElementById('xp-display');
    const coinsDisplay = document.getElementById('coins-display');

    // Timer logic
    let timeElapsed = 18.42;
    const timerDisplay = document.getElementById('timer');
    let timerInterval;

    function startTimer() {
        clearInterval(timerInterval);
        timerInterval = setInterval(() => {
            timeElapsed += 0.01;
            let mins = Math.floor(timeElapsed / 60);
            let secs = Math.floor(timeElapsed % 60);
            let ms = Math.floor((timeElapsed * 100) % 100);
            timerDisplay.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
        }, 10);
    }

    function stopTimer() {
        clearInterval(timerInterval);
    }

    function updateStatsDisplay() {
        if(scoreDisplay) scoreDisplay.textContent = score;
        if(xpDisplay) xpDisplay.textContent = xp;
        if(coinsDisplay) coinsDisplay.textContent = coins;
    }

    function loadLevel(level) {
        if (level > oddOneOutQuestions.length) {
            alert("Congratulations! You completed all levels! Restarting from level 1.");
            currentLevel = 1;
            localStorage.setItem('oddOneOutLevel', currentLevel);
            level = 1;
        }

        const q = oddOneOutQuestions[level - 1];
        selectedOption = null;

        // Update titles
        const levelStr = level.toString().padStart(2, '0');
        levelLabel.textContent = `LEVEL ${levelStr}`;
        subTitle.textContent = `AI VOICE BUDDY | LEVEL ${levelStr} | BEGINNER`;

        // Generate options HTML
        optionsGrid.innerHTML = '';
        q.options.forEach((opt, index) => {
            const letter = ['A', 'B', 'C', 'D'][index];
            const card = document.createElement('div');
            card.className = 'option-card';
            card.dataset.option = opt.text.toLowerCase();
            card.innerHTML = `
                <div class="card-border"></div>
                <div class="card-content">
                    <span class="option-text">${opt.text}</span>
                    <div class="option-icon" style="font-family: 'Outfit', sans-serif; font-weight: 900; font-size: 1.2rem; font-style: normal;">${letter}</div>
                    <div class="selected-label">SELECTED</div>
                </div>
            `;
            
            // Add click listener
            card.addEventListener('click', () => {
                document.querySelectorAll('.option-card').forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                selectedOption = card.dataset.option;
            });
            
            optionsGrid.appendChild(card);
        });

        // Reset UI
        feedbackSection.classList.add('hidden');
        actionSection.style.display = 'flex';
        
        // Reset timer for new level
        timeElapsed = 0;
        startTimer();
    }

    confirmBtn.addEventListener('click', () => {
        if (!selectedOption) {
            alert('Please select an option first!');
            return;
        }

        stopTimer();

        // Button pop effect
        confirmBtn.style.transform = 'scale(0.95)';
        setTimeout(() => { confirmBtn.style.transform = 'scale(1)'; }, 100);
        
        const q = oddOneOutQuestions[currentLevel - 1];
        actionSection.style.display = 'none';
        feedbackSection.classList.remove('hidden');
        
        if (selectedOption === q.correct) {
            // Correct answer
            if ('speechSynthesis' in window) window.speechSynthesis.speak(new SpeechSynthesisUtterance("Correct!"));
            score += 100;
            xp += 30;
            coins += 20;
            
            localStorage.setItem('oddOneOutScore', score);
            localStorage.setItem('oddOneOutXp', xp);
            localStorage.setItem('oddOneOutCoins', coins);

            updateStatsDisplay();

            feedbackSection.className = 'feedback-section border-success';
            feedbackTitle.className = 'text-success';
            feedbackTitle.innerHTML = '<i class="fa-solid fa-circle-check"></i> Correct!';
            feedbackDesc.textContent = q.explanation;
            nextBtn.textContent = 'NEXT LEVEL';
        } else {
            // Incorrect answer
            if ('speechSynthesis' in window) window.speechSynthesis.speak(new SpeechSynthesisUtterance("Incorrect!"));
            feedbackSection.className = 'feedback-section border-error';
            feedbackTitle.className = 'text-error';
            feedbackTitle.innerHTML = '<i class="fa-solid fa-circle-xmark"></i> Incorrect!';
            feedbackDesc.textContent = "That's not the odd one out. Try again!";
            nextBtn.textContent = 'TRY AGAIN';
        }
    });

    nextBtn.addEventListener('click', () => {
        if (nextBtn.textContent === 'TRY AGAIN') {
            // Reset current level selection
            feedbackSection.classList.add('hidden');
            actionSection.style.display = 'flex';
            document.querySelectorAll('.option-card').forEach(c => c.classList.remove('selected'));
            selectedOption = null;
            startTimer(); // resume timer
        } else {
            // Proceed to next level
            currentLevel++;
            localStorage.setItem('oddOneOutLevel', currentLevel);
            loadLevel(currentLevel);
        }
    });

    // Initialize game
    updateStatsDisplay();
    loadLevel(currentLevel);
});
