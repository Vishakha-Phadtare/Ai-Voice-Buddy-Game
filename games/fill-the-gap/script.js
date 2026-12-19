document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // DOM ELEMENTS
    // ----------------------------------------------------
    const levelText = document.getElementById('level-text');
    const diffText = document.getElementById('diff-text');
    const timerText = document.getElementById('timer-text');
    const progressText = document.getElementById('progress-text');
    const progressSegments = document.getElementById('progress-segments');
    
    const sentenceText = document.getElementById('sentence-text');
    const hintText = document.getElementById('hint-text');
    const optionsGrid = document.getElementById('options-grid');
    const chatBubble = document.getElementById('chat-bubble');
    
    const btnTts = document.getElementById('btn-tts');
    const btnMic = document.getElementById('btn-mic');
    const btnSkip = document.getElementById('btn-skip');
    const skipHint = document.getElementById('skip-hint');
    const soundwaveLeft = document.getElementById('soundwave-left');
    const soundwaveRight = document.getElementById('soundwave-right');
    const micHint = document.getElementById('mic-hint');
    
    const rewardXp = document.getElementById('reward-xp');
    const rewardCoins = document.getElementById('reward-coins');
    
    const levelModal = document.getElementById('level-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalScore = document.getElementById('modal-score');
    const modalAccuracy = document.getElementById('modal-accuracy');
    const modalXp = document.getElementById('modal-xp');
    const modalCoins = document.getElementById('modal-coins');
    const modalCombo = document.getElementById('modal-combo');
    const btnModalNext = document.getElementById('btn-modal-next');
    const btnModalRetry = document.getElementById('btn-modal-retry');

    // ----------------------------------------------------
    // GAME STATE
    // ----------------------------------------------------
    let player = {
        level: parseInt(localStorage.getItem('fg_level')) || 1,
        highestLevel: parseInt(localStorage.getItem('fg_highest_level')) || 1,
        xp: parseInt(localStorage.getItem('fg_xp')) || 0,
        coins: parseInt(localStorage.getItem('fg_coins')) || 0,
        bestCombo: parseInt(localStorage.getItem('fg_best_combo')) || 0,
    };

    let currentLevelData = null;
    let currentQIndex = 0;
    
    // Tracking current level session
    let session = {
        correct: 0,
        wrong: 0,
        skipped: 0,
        skipsLeft: 3,
        streak: 0,
        bestSessionCombo: 0,
        xpEarned: 0,
        coinsEarned: 0
    };

    let timerInterval = null;
    let timeRemaining = 0;
    let hintUsed = false;
    let isWaitingForNext = false;
    let recognition = null;

    // ----------------------------------------------------
    // INITIALIZATION
    // ----------------------------------------------------
    function init() {
        updateStatsUI();
        initSpeechRecognition();
        loadLevel();
    }

    function saveProgress() {
        localStorage.setItem('fg_level', player.level);
        localStorage.setItem('fg_highest_level', player.highestLevel);
        localStorage.setItem('fg_xp', player.xp);
        localStorage.setItem('fg_coins', player.coins);
        localStorage.setItem('fg_best_combo', player.bestCombo);
    }

    function updateStatsUI() {
        rewardXp.innerHTML = `<i class="fa-solid fa-star" style="color: #fbbf24;"></i> ${player.xp} XP`;
        rewardCoins.innerHTML = `<i class="fa-solid fa-coins" style="color: #facc15;"></i> ${player.coins} Coins`;
    }

    function loadLevel() {
        // Find level data (limit to 500 max)
        const lvlToLoad = Math.min(player.level, 500);
        currentLevelData = fillGapLevels.find(l => l.level === lvlToLoad);
        
        if (!currentLevelData) {
            alert("Congratulations! You've reached the end of the game!");
            return;
        }

        levelText.textContent = `Level ${currentLevelData.level}`;
        diffText.textContent = currentLevelData.difficulty;
        
        // Reset session
        session = {
            correct: 0,
            wrong: 0,
            skipped: 0,
            skipsLeft: 3,
            streak: 0,
            bestSessionCombo: 0,
            xpEarned: 0,
            coinsEarned: 0
        };
        
        currentQIndex = 0;
        levelModal.classList.add('hidden');
        loadQuestion();
    }

    function loadQuestion() {
        isWaitingForNext = false;
        hintUsed = false;
        
        const q = currentLevelData.questions[currentQIndex];
        
        // Update UI
        progressText.textContent = `Question ${currentQIndex + 1}/10`;
        updateProgressSegments();
        skipHint.textContent = `You can skip ${session.skipsLeft} more`;
        btnSkip.disabled = session.skipsLeft <= 0;
        
        // Timer settings
        if (currentLevelData.difficulty === "Easy") timeRemaining = 20;
        else if (currentLevelData.difficulty === "Medium") timeRemaining = 15;
        else timeRemaining = 10;
        
        updateTimerUI();
        startTimer();

        // Render Sentence
        sentenceText.innerHTML = q.sentence.replace('______', '<span class="blank-box">------</span>');
        
        // Render Hint
        hintText.innerHTML = `<i class="fa-regular fa-lightbulb"></i> Tap for Hint`;
        hintText.onclick = () => {
            if (isWaitingForNext) return;
            hintUsed = true;
            hintText.innerHTML = `💡 ${q.hint}`;
        };

        // Render Options
        optionsGrid.innerHTML = '';
        q.options.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = opt;
            btn.onclick = () => handleAnswer(opt, btn);
            optionsGrid.appendChild(btn);
        });

        // TTS
        btnTts.onclick = () => {
            if ('speechSynthesis' in window) {
                // Speak the sentence with a "blank" sound
                const textToSpeak = q.sentence.replace('______', 'blank');
                window.speechSynthesis.speak(new SpeechSynthesisUtterance(textToSpeak));
            }
        };

        chatBubble.textContent = "Listen carefully and fill in the correct word!";
    }

    function updateProgressSegments() {
        progressSegments.innerHTML = '';
        for (let i = 0; i < 10; i++) {
            const seg = document.createElement('div');
            seg.className = `segment ${i < currentQIndex ? 'filled' : ''}`;
            progressSegments.appendChild(seg);
        }
    }

    // ----------------------------------------------------
    // TIMER LOGIC
    // ----------------------------------------------------
    function startTimer() {
        clearInterval(timerInterval);
        timerInterval = setInterval(() => {
            timeRemaining--;
            updateTimerUI();
            if (timeRemaining <= 0) {
                clearInterval(timerInterval);
                chatBubble.textContent = "Time's up!";
                handleAnswer(null, null); // Timeout
            }
        }, 1000);
    }

    function updateTimerUI() {
        const m = Math.floor(timeRemaining / 60);
        const s = timeRemaining % 60;
        timerText.textContent = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    }

    // ----------------------------------------------------
    // ANSWER HANDLING
    // ----------------------------------------------------
    function handleAnswer(userAnswer, buttonEl) {
        if (isWaitingForNext) return;
        isWaitingForNext = true;
        clearInterval(timerInterval);

        const q = currentLevelData.questions[currentQIndex];
        
        // Disable all buttons
        const allBtns = optionsGrid.querySelectorAll('.option-btn');
        allBtns.forEach(b => {
            b.disabled = true;
            if (b.textContent === q.answer) {
                b.classList.add('correct');
            }
        });

        let isCorrect = false;
        
        // Normalize for voice input comparisons
        if (userAnswer) {
            const cleanUser = userAnswer.trim().toLowerCase().replace(/[^\w\s]/gi, '');
            const cleanTarget = q.answer.trim().toLowerCase().replace(/[^\w\s]/gi, '');
            isCorrect = (cleanUser === cleanTarget);
        }

        if (isCorrect) {
            // SUCCESS
            if ('speechSynthesis' in window) {
                window.speechSynthesis.speak(new SpeechSynthesisUtterance("Correct!"));
            }

            if (buttonEl) buttonEl.classList.add('correct');
            
            sentenceText.innerHTML = q.sentence.replace('______', `<span style="color: #10b981; font-weight: 800;">${q.answer}</span>`);
            
            // Economy math
            let xp = hintUsed ? 10 : 20;
            if (timeRemaining > (currentLevelData.difficulty === "Easy" ? 15 : 10)) xp += 5; // Fast bonus
            
            session.streak++;
            if (session.streak >= 5) xp += 10;
            else if (session.streak >= 3) xp += 5;
            
            if (session.streak > session.bestSessionCombo) session.bestSessionCombo = session.streak;
            if (session.streak > player.bestCombo) player.bestCombo = session.streak;

            let coins = 15;
            
            session.xpEarned += xp;
            session.coinsEarned += coins;
            session.correct++;
            
            player.xp += xp;
            player.coins += coins;
            
            chatBubble.textContent = `Correct! 🎉 +${xp} XP`;
            playSound('success');

        } else {
            // FAIL or TIMEOUT
            if ('speechSynthesis' in window) {
                window.speechSynthesis.speak(new SpeechSynthesisUtterance("Incorrect, try again."));
            }

            if (buttonEl) buttonEl.classList.add('wrong');
            
            session.streak = 0;
            session.wrong++;
            
            const reason = userAnswer === null ? "Time's up!" : "Not quite!";
            chatBubble.textContent = `${reason} The correct answer is: ${q.answer}. ${q.explanation}`;
            playSound('wrong');
        }

        saveProgress();
        updateStatsUI();

        // Move to next
        setTimeout(nextQuestion, isCorrect ? 1500 : 3500);
    }

    btnSkip.onclick = () => {
        if (isWaitingForNext || session.skipsLeft <= 0) return;
        isWaitingForNext = true;
        clearInterval(timerInterval);
        
        session.skipsLeft--;
        session.skipped++;
        session.streak = 0;
        
        const q = currentLevelData.questions[currentQIndex];
        chatBubble.textContent = `Skipped. The answer was: ${q.answer}`;
        
        // Highlight correct
        optionsGrid.querySelectorAll('.option-btn').forEach(b => {
            b.disabled = true;
            if (b.textContent === q.answer) b.classList.add('correct');
        });

        setTimeout(nextQuestion, 1500);
    };

    function nextQuestion() {
        currentQIndex++;
        if (currentQIndex >= 10) {
            showLevelComplete();
        } else {
            loadQuestion();
        }
    }

    // ----------------------------------------------------
    // VOICE INPUT
    // ----------------------------------------------------
    function initSpeechRecognition() {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            micHint.textContent = "Voice not supported";
            return;
        }

        recognition = new SpeechRecognition();
        recognition.lang = 'en-US';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        recognition.onstart = () => {
            soundwaveLeft.classList.remove('hidden');
            soundwaveRight.classList.remove('hidden');
            micHint.textContent = "Listening...";
        };

        recognition.onresult = (event) => {
            if (isWaitingForNext) return;
            const transcript = event.results[0][0].transcript;
            micHint.textContent = `You said: "${transcript}"`;
            handleAnswer(transcript, null); // Pass voice as answer
        };

        recognition.onspeechend = () => {
            recognition.stop();
            soundwaveLeft.classList.add('hidden');
            soundwaveRight.classList.add('hidden');
        };

        recognition.onerror = (event) => {
            soundwaveLeft.classList.add('hidden');
            soundwaveRight.classList.add('hidden');
            micHint.textContent = "Try again!";
        };

        btnMic.onclick = () => {
            if (isWaitingForNext) return;
            try { recognition.start(); } catch(e) {}
        };
    }

    // ----------------------------------------------------
    // LEVEL COMPLETE MODAL
    // ----------------------------------------------------
    function showLevelComplete() {
        const accuracy = Math.round((session.correct / 10) * 100);
        const passed = session.correct >= 6;

        modalTitle.textContent = `LEVEL ${currentLevelData.level} ${passed ? 'COMPLETE! 🎉' : 'FAILED ❌'}`;
        modalTitle.style.color = passed ? 'var(--primary)' : 'var(--danger)';
        
        modalScore.textContent = `${session.correct}/10`;
        modalAccuracy.textContent = `${accuracy}%`;
        modalXp.textContent = `+${session.xpEarned}`;
        modalCoins.textContent = `+${session.coinsEarned}`;
        modalCombo.textContent = `x${session.bestSessionCombo}`;

        if (passed) {
            btnModalNext.style.display = 'inline-block';
            btnModalRetry.style.display = 'none';
            btnModalNext.textContent = 'NEXT LEVEL 🔓';
            
            if (player.level === player.highestLevel) {
                player.highestLevel++;
            }
            player.level++; // Auto increment for next load
            saveProgress();
        } else {
            btnModalNext.style.display = 'none';
            btnModalRetry.style.display = 'inline-block';
        }

        levelModal.classList.remove('hidden');
    }

    btnModalNext.onclick = () => loadLevel();
    btnModalRetry.onclick = () => loadLevel(); // Reloads current level

    // Simple beep function for feedback
    function playSound(type) {
        try {
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);
            
            if (type === 'success') {
                osc.type = 'sine';
                osc.frequency.setValueAtTime(500, ctx.currentTime);
                osc.frequency.exponentialRampToValueAtTime(1000, ctx.currentTime + 0.1);
                gain.gain.setValueAtTime(0.2, ctx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
                osc.start();
                osc.stop(ctx.currentTime + 0.2);
            } else {
                osc.type = 'square';
                osc.frequency.setValueAtTime(300, ctx.currentTime);
                osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.2);
                gain.gain.setValueAtTime(0.2, ctx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
                osc.start();
                osc.stop(ctx.currentTime + 0.2);
            }
        } catch (e) {}
    }

    // Start
    init();
});
