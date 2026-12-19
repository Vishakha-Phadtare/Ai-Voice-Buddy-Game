document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // DOM ELEMENTS
    // ----------------------------------------------------
    const levelText = document.getElementById('level-text');
    const diffText = document.getElementById('diff-text');
    const timerText = document.getElementById('timer-text');
    const progressText = document.getElementById('progress-text');
    const progressSegments = document.getElementById('progress-segments');
    
    const targetWord = document.getElementById('target-word');
    const optionsGrid = document.getElementById('options-grid');
    const chatBubble = document.getElementById('chat-bubble');
    
    const btnTts = document.getElementById('btn-tts');
    const btnMic = document.getElementById('btn-mic');
    const btnSkip = document.getElementById('btn-skip');
    const skipHint = document.getElementById('skip-hint');
    const soundwaveLeft = document.getElementById('soundwave-left');
    const soundwaveRight = document.getElementById('soundwave-right');
    const micHint = document.getElementById('mic-hint');
    
    const feedbackBox = document.getElementById('feedback-box');
    const feedbackIcon = document.getElementById('feedback-icon');
    const feedbackContent = document.getElementById('feedback-content');
    const feedbackXp = document.getElementById('feedback-xp');
    const feedbackCoins = document.getElementById('feedback-coins');

    const rewardXpTotal = document.getElementById('reward-xp-total');
    const rewardCoinsTotal = document.getElementById('reward-coins-total');
    
    const levelModal = document.getElementById('level-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalScore = document.getElementById('modal-score');
    const modalAccuracy = document.getElementById('modal-accuracy');
    const modalXp = document.getElementById('modal-xp');
    const modalCoins = document.getElementById('modal-coins');
    const modalCombo = document.getElementById('modal-combo');
    const btnModalNext = document.getElementById('btn-modal-next');
    const btnModalRetry = document.getElementById('btn-modal-retry');

    const letters = ['A', 'B', 'C', 'D'];
    const icons = ['fa-bolt', 'fa-shield-halved', 'fa-feather', 'fa-leaf', 'fa-fire', 'fa-moon', 'fa-sun', 'fa-water'];

    // ----------------------------------------------------
    // GAME STATE
    // ----------------------------------------------------
    let player = {
        level: parseInt(localStorage.getItem('wm_level')) || 1,
        highestLevel: parseInt(localStorage.getItem('wm_highest_level')) || 1,
        xp: parseInt(localStorage.getItem('wm_xp')) || 0,
        coins: parseInt(localStorage.getItem('wm_coins')) || 0,
        bestCombo: parseInt(localStorage.getItem('wm_best_combo')) || 0,
    };

    let currentLevelData = null;
    let currentQIndex = 0;
    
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
        localStorage.setItem('wm_level', player.level);
        localStorage.setItem('wm_highest_level', player.highestLevel);
        localStorage.setItem('wm_xp', player.xp);
        localStorage.setItem('wm_coins', player.coins);
        localStorage.setItem('wm_best_combo', player.bestCombo);
    }

    function updateStatsUI() {
        rewardXpTotal.innerHTML = `<i class="fa-solid fa-star" style="color: #fbbf24;"></i> ${player.xp} XP`;
        rewardCoinsTotal.innerHTML = `<i class="fa-solid fa-coins" style="color: #facc15;"></i> ${player.coins} Coins`;
    }

    function loadLevel() {
        const lvlToLoad = Math.min(player.level, 500);
        currentLevelData = wordMeaningLevels.find(l => l.level === lvlToLoad);
        
        if (!currentLevelData) {
            alert("Congratulations! You've reached the end of the game!");
            return;
        }

        levelText.textContent = `Level ${currentLevelData.level}`;
        diffText.textContent = currentLevelData.difficulty;
        
        session = {
            correct: 0, wrong: 0, skipped: 0, skipsLeft: 3,
            streak: 0, bestSessionCombo: 0, xpEarned: 0, coinsEarned: 0
        };
        
        currentQIndex = 0;
        levelModal.classList.add('hidden');
        loadQuestion();
    }

    function loadQuestion() {
        isWaitingForNext = false;
        feedbackBox.classList.add('hidden');
        feedbackBox.classList.remove('correct-state');
        feedbackBox.classList.remove('wrong-state');
        // feedbackBox.style.backgroundColor = '';
        // feedbackBox.style.borderColor = '';
        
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

        // Render Word
        targetWord.textContent = q.word;

        // Render Options Grid
        optionsGrid.innerHTML = '';
        q.options.forEach((opt, idx) => {
            const btn = document.createElement('button');
            btn.className = 'option-card';
            
            const randomIcon = icons[Math.floor(Math.random() * icons.length)];
            
            btn.innerHTML = `
                <div class="opt-letter">${letters[idx]}</div>
                <div class="opt-text">${opt}</div>
                <i class="fa-solid ${randomIcon} opt-icon"></i>
            `;
            
            btn.onclick = () => handleAnswer(opt, btn, letters[idx]);
            optionsGrid.appendChild(btn);
        });

        // TTS
        btnTts.onclick = () => {
            if ('speechSynthesis' in window) {
                window.speechSynthesis.speak(new SpeechSynthesisUtterance(q.word));
            }
        };

        chatBubble.textContent = "Listen and match the meaning!";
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
                chatBubble.textContent = "Time's up! ⏰";
                handleAnswer(null, null, null);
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
    function handleAnswer(userAnswer, buttonEl, userLetter) {
        if (isWaitingForNext) return;
        isWaitingForNext = true;
        clearInterval(timerInterval);

        const q = currentLevelData.questions[currentQIndex];
        let isCorrect = false;
        let correctBtn = null;
        
        // Find correct button for highlighting
        const allBtns = optionsGrid.querySelectorAll('.option-card');
        allBtns.forEach((b, idx) => {
            b.disabled = true;
            const btnText = b.querySelector('.opt-text').textContent;
            if (btnText === q.answer) {
                correctBtn = b;
                
                // If it was voice, check letter or exact text
                if (userAnswer) {
                    const cleanUser = userAnswer.trim().toLowerCase().replace(/[^\w\s]/gi, '');
                    const cleanTarget = q.answer.trim().toLowerCase().replace(/[^\w\s]/gi, '');
                    const cleanLetter = userLetter ? userLetter.toLowerCase() : cleanUser;
                    
                    if (cleanUser === cleanTarget || cleanLetter === letters[idx].toLowerCase()) {
                        isCorrect = true;
                        buttonEl = b;
                    }
                }
            }
        });

        // If clicked natively
        if (userAnswer && userAnswer === q.answer) isCorrect = true;

        if (isCorrect) {
            // SUCCESS
            if ('speechSynthesis' in window) window.speechSynthesis.speak(new SpeechSynthesisUtterance("Correct!"));
            
            if (buttonEl) buttonEl.classList.add('active-correct');
            
            let xp = 20;
            if (timeRemaining > (currentLevelData.difficulty === "Easy" ? 15 : 10)) xp += 5;
            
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
            
            showFeedback(true, xp, coins, q);
            playSound('success');

        } else {
            // FAIL or TIMEOUT
            if ('speechSynthesis' in window) window.speechSynthesis.speak(new SpeechSynthesisUtterance("Incorrect"));
            
            if (buttonEl) {
                buttonEl.classList.add('active-wrong');
            }
            if (correctBtn) correctBtn.classList.add('active-correct'); // Highlight correct
            
            session.streak = 0;
            session.wrong++;
            
            showFeedback(false, 0, 0, q, userAnswer === null);
            playSound('wrong');
        }

        saveProgress();
        updateStatsUI();

        setTimeout(nextQuestion, isCorrect ? 2500 : 3500);
    }

    function showFeedback(isSuccess, xp, coins, q, isTimeout = false) {
        feedbackBox.classList.remove('hidden');
        if (isSuccess) {
            feedbackBox.className = "feedback-box correct-state";
            feedbackIcon.innerHTML = `<i class="fa-solid fa-check"></i>`;
            feedbackIcon.style.background = "#10b981";
            feedbackContent.innerHTML = `
                <h4>Correct!</h4>
                <p><strong>${q.word}</strong> means <span class="highlight-green">${q.answer}</span>.</p>
                <p style="font-size: 0.85rem; color: #94a3b8; margin-top: 5px;"><em>Example: ${q.example}</em></p>
            `;
            feedbackXp.innerHTML = `<i class="fa-solid fa-star" style="color: #fbbf24;"></i> +${xp} XP`;
            feedbackCoins.innerHTML = `<i class="fa-solid fa-coins" style="color: #facc15;"></i> +${coins} Coins`;
        } else {
            feedbackBox.className = "feedback-box wrong-state";
            feedbackIcon.innerHTML = `<i class="fa-solid fa-xmark"></i>`;
            feedbackIcon.style.background = "#ef4444";
            
            const title = isTimeout ? "Time's up!" : "Not quite!";
            feedbackContent.innerHTML = `
                <h4 style="color:#f87171">${title}</h4>
                <p><strong>${q.word}</strong> actually means <span style="color:#f87171; font-weight:700;">${q.answer}</span>.</p>
                <p style="font-size: 0.85rem; color: #94a3b8; margin-top: 5px;"><em>Example: ${q.example}</em></p>
            `;
            feedbackXp.innerHTML = `<i class="fa-solid fa-star" style="color: #94a3b8;"></i> +0 XP`;
            feedbackCoins.innerHTML = `<i class="fa-solid fa-coins" style="color: #94a3b8;"></i> +0 Coins`;
        }
    }

    btnSkip.onclick = () => {
        if (isWaitingForNext || session.skipsLeft <= 0) return;
        isWaitingForNext = true;
        clearInterval(timerInterval);
        
        session.skipsLeft--;
        session.skipped++;
        session.streak = 0;
        
        const q = currentLevelData.questions[currentQIndex];
        chatBubble.textContent = `Skipped.`;
        
        // Highlight correct
        optionsGrid.querySelectorAll('.option-card').forEach(b => {
            b.disabled = true;
            if (b.querySelector('.opt-text').textContent === q.answer) b.classList.add('active-correct');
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
            micHint.textContent = "Listening... (Say A, B, C, D or the meaning)";
        };

        recognition.onresult = (event) => {
            if (isWaitingForNext) return;
            const transcript = event.results[0][0].transcript;
            micHint.textContent = `You said: "${transcript}"`;
            handleAnswer(transcript, null, transcript); // Pass voice as answer
        };

        recognition.onspeechend = () => {
            recognition.stop();
            soundwaveLeft.classList.add('hidden');
            soundwaveRight.classList.add('hidden');
        };

        recognition.onerror = () => {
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
        modalTitle.style.color = passed ? '#f472b6' : '#ef4444';
        
        modalScore.textContent = `${session.correct}/10`;
        modalAccuracy.textContent = `${accuracy}%`;
        modalXp.textContent = `+${session.xpEarned}`;
        modalCoins.textContent = `+${session.coinsEarned}`;
        modalCombo.textContent = `x${session.bestSessionCombo}`;

        if (passed) {
            btnModalNext.style.display = 'inline-block';
            btnModalRetry.style.display = 'none';
            btnModalNext.textContent = 'NEXT LEVEL 🔓';
            
            if (player.level === player.highestLevel) player.highestLevel++;
            player.level++;
            saveProgress();
        } else {
            btnModalNext.style.display = 'none';
            btnModalRetry.style.display = 'inline-block';
        }

        levelModal.classList.remove('hidden');
    }

    btnModalNext.onclick = () => loadLevel();
    btnModalRetry.onclick = () => loadLevel();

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

    init();
});
