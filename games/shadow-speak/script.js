document.addEventListener('DOMContentLoaded', () => {
    
    // --- UI ELEMENTS ---
    const ui = {
        roundValue: document.getElementById('round-value'),
        xpVal: document.getElementById('xp-val'),
        coinVal: document.getElementById('coin-val'),
        livesVal: document.getElementById('lives-val'),
        gameTimer: document.getElementById('game-timer'),
        scoreTotalVal: document.getElementById('score-total-val'),
        
        aiMessage: document.getElementById('ai-message'),
        aiSoundwave: document.getElementById('ai-soundwave'),
        
        micBtn: document.getElementById('mic-btn'),
        micRing: document.getElementById('mic-ring'),
        statusText: document.getElementById('status-text'),
        centerTimerVal: document.getElementById('center-timer-val'),
        transcriptText: document.getElementById('transcript-text'),
        clueInstruction: document.getElementById('clue-instruction'),
        btnFinish: document.getElementById('btn-finish'),
        
        resultText: document.getElementById('result-text'),
        
        progressText: document.getElementById('progress-text'),
        progressBars: document.getElementById('progress-bars'),
        rewardXp: document.getElementById('reward-xp'),
        rewardCoins: document.getElementById('reward-coins'),
        
        btnHint: document.getElementById('btn-hint'),
        hintCost: document.getElementById('hint-cost'),
        btnReplay: document.getElementById('btn-replay'),
        btnSkip: document.getElementById('btn-skip'),
        btnNext: document.getElementById('btn-next'),
        
        gameOverOverlay: document.getElementById('game-over-overlay'),
        gameOverTitle: document.getElementById('game-over-title'),
        gameOverSubtitle: document.getElementById('game-over-subtitle'),
        finalXp: document.getElementById('final-xp'),
        finalCoins: document.getElementById('final-coins'),
        finalScore: document.getElementById('final-score'),
        btnPlayAgain: document.getElementById('btn-play-again')
    };

    // --- GAME DATA ---
    const LEVEL_DATA = [
        { word: "MOUNTAIN", clue: "I am a very high natural place. People climb me to enjoy beautiful views.", hint: "Think about a very high natural place." },
        { word: "JOURNEY", clue: "I am the act of traveling from one place to another, especially over a long distance.", hint: "It means traveling a long way." },
        { word: "CURIOSITY", clue: "I am a strong desire to know or learn something.", hint: "When you really want to learn about something new." },
        { word: "ADVENTURE", clue: "I am an unusual and exciting or daring experience.", hint: "An exciting trip or experience." },
        { word: "ACHIEVEMENT", clue: "I am a thing done successfully with effort, skill, or courage.", hint: "When you succeed at a difficult task." }
    ];
    
    // --- STATE ---
    let state = {
        round: 0,
        maxRounds: 5,
        score: 0,
        xp: 0,
        coins: 0,
        lives: 3,
        timeLeft: 20,
        timerInterval: null,
        targetWord: "",
        targetClue: "",
        targetHint: "",
        isRecording: false,
        transcript: "",
        lastConfidence: 0.8,
        hintsLeft: 3,
        guessCount: 0,
        roundActive: false
    };

    // --- GLOBAL MICROPHONE STREAM ---
    // Removed getUserMedia as Web Speech API handles its own microphone access

    // --- SPEECH RECOGNITION SETUP ---
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    let recognition = null;
    if (SpeechRecognition) {
        recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onresult = (event) => {
            if (!state.isRecording) return; // Ignore speech if it's not the player's turn
            
            let interimTranscript = '';
            let finalTranscript = '';
            let confidenceSum = 0;
            let confidenceCount = 0;

            for (let i = event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) {
                    finalTranscript += event.results[i][0].transcript;
                    confidenceSum += event.results[i][0].confidence;
                    confidenceCount++;
                } else {
                    interimTranscript += event.results[i][0].transcript;
                }
            }
            
            if (confidenceCount > 0) {
                state.lastConfidence = confidenceSum / confidenceCount;
            }

            state.transcript += finalTranscript;
            ui.transcriptText.textContent = state.transcript + interimTranscript;
        };

        recognition.onerror = (event) => {
            console.error('Speech recognition error', event.error);
            if (event.error === 'not-allowed') {
                ui.statusText.textContent = "Microphone access denied!";
            } else {
                ui.statusText.textContent = "Error: " + event.error;
            }
            if (state.isRecording) {
                state.isRecording = false;
                ui.micRing.style.boxShadow = '0 0 30px rgba(168,85,247,0.2), inset 0 0 20px rgba(168,85,247,0.2)';
                ui.micBtn.style.transform = 'scale(1)';
            }
        };

        recognition.onend = () => {
            if (state.isRecording) {
                // Instead of aggressive looping which crashes Android, we stop recording
                // so the user has to tap again or it processes what they said.
                stopRecordingAndAnalyze();
            }
        };
    } else {
        alert("Speech Recognition is not supported in this browser. Please use Chrome.");
    }

    // --- TEXT TO SPEECH SETUP ---
    const synth = window.speechSynthesis;
    function speakAI(text, callback) {
        if (synth.speaking) synth.cancel();
        ui.aiSoundwave.style.visibility = 'visible';
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.pitch = 1.2;
        utterance.rate = 1.0;
        
        utterance.onend = () => {
            ui.aiSoundwave.style.visibility = 'hidden';
            if (callback) callback();
        };
        
        synth.speak(utterance);
    }

    function playSuccessSound() {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        const ctx = new AudioContext();
        const osc = ctx.createOscillator();
        const gainNode = ctx.createGain();
        osc.connect(gainNode);
        gainNode.connect(ctx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.1);
        gainNode.gain.setValueAtTime(0.5, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.3);
    }

    // --- CORE LOGIC ---

    async function initGame() {
        // SpeechRecognition will be started only when it's the user's turn

        state.round = 0;
        state.score = 0;
        state.xp = 0;
        state.coins = 0;
        state.lives = 3;
        state.hintsLeft = 3;
        ui.gameOverOverlay.classList.add('hidden');
        ui.btnNext.innerHTML = 'NEXT ROUND <i class="fa-solid fa-arrow-right"></i>';
        ui.btnNext.style.display = 'none'; // Hide start button during game
        updateStatsUI();
        updateProgressUI();
        startNextRound();
    }

    function startNextRound() {
        if (state.lives <= 0) {
            endGame(false);
            return;
        }
        
        if (state.round >= state.maxRounds) {
            endGame(true);
            return;
        }

        state.round++;
        state.timeLeft = 20;
        state.guessCount = 0;
        state.transcript = "";
        state.roundActive = true;
        
        const level = LEVEL_DATA[state.round - 1];
        state.targetWord = level.word;
        state.targetClue = level.clue;
        state.targetHint = level.hint;

        updateStatsUI();
        resetRoundUI();

        // AI Speaks Clue
        ui.aiMessage.textContent = state.targetClue;
        ui.clueInstruction.textContent = "WAIT FOR THE AI TO FINISH...";
        speakAI("Listen carefully to my clue. " + state.targetClue, () => {
            // Enable Player Input manually to avoid Android Chrome conflict
            ui.micBtn.disabled = false;
            ui.clueInstruction.textContent = "TAP THE MIC TO SPEAK";
            ui.micBtn.classList.add('pulse-animation'); // optional hint
            startTimer();
        });
    }

    function resetRoundUI() {
        ui.roundValue.textContent = `${state.round} / ${state.maxRounds}`;
        ui.centerTimerVal.textContent = "20s";
        ui.gameTimer.textContent = "20s";
        ui.transcriptText.textContent = "...";
        ui.resultText.innerHTML = "...";
        ui.resultText.className = "chat-bubble dark-border";
        ui.resultText.style.borderColor = "rgba(255, 255, 255, 0.1)"; // reset border
        
        ui.btnFinish.disabled = true;
        ui.micBtn.disabled = true;
        
        ui.btnHint.disabled = false;
        ui.btnSkip.disabled = false;
        ui.btnReplay.disabled = false;
    }

    function updateStatsUI() {
        ui.xpVal.textContent = state.xp;
        ui.coinVal.textContent = state.coins;
        ui.livesVal.textContent = state.lives;
        ui.scoreTotalVal.textContent = state.score + " XP";
        ui.rewardXp.textContent = state.xp;
        ui.rewardCoins.textContent = state.coins;
    }

    function updateProgressUI() {
        ui.progressText.textContent = `${state.round} / ${state.maxRounds}`;
        const bars = ui.progressBars.children;
        for (let i = 0; i < bars.length; i++) {
            if (i < state.round) {
                bars[i].className = "seg active-green";
            } else {
                bars[i].className = "seg inactive";
            }
        }
    }

    // --- TIMER LOGIC ---
    function startTimer() {
        clearInterval(state.timerInterval);
        state.timerInterval = setInterval(() => {
            state.timeLeft--;
            ui.centerTimerVal.textContent = `${state.timeLeft}s`;
            ui.gameTimer.textContent = `${state.timeLeft}s`;
            
            if (state.timeLeft <= 0) {
                clearInterval(state.timerInterval);
                timeUp();
            }
        }, 1000);
    }

    function timeUp() {
        state.roundActive = false;
        if (state.isRecording) stopRecording();
        ui.statusText.textContent = "TIME UP";
        ui.micBtn.disabled = true;
        ui.btnFinish.disabled = true;
        
        state.lives -= 1;
        updateStatsUI();
        
        ui.resultText.innerHTML = `
            <span class="text-red">TIME UP</span><br>
            <span style="font-size:0.9rem; font-weight:normal; color:#cbd5e1">No answer detected.</span><br>
            <span style="font-size:0.9rem; font-weight:normal; color:#cbd5e1">The correct word was:</span><br>
            <strong class="text-blue">${state.targetWord}</strong>
        `;
        
        speakAI("Time is up. Let's move to the next round.", () => {
            if (state.lives <= 0) {
                endGame(false);
            } else {
                startNextRound();
            }
        });
    }

    // --- RECORDING LOGIC ---
    ui.micBtn.addEventListener('click', () => {
        if (!state.roundActive) return;
        if (!state.isRecording) {
            startRecording();
        } else {
            stopRecordingAndAnalyze();
        }
    });

    ui.btnFinish.addEventListener('click', () => {
        stopRecordingAndAnalyze();
    });

    function startRecording() {
        if (!recognition || !state.roundActive) return;
        try { recognition.start(); } catch(e) {}
        state.isRecording = true;
        state.transcript = ""; // Clear for the new guess
        state.lastConfidence = 0.8; // Default fallback
        ui.transcriptText.textContent = "Listening...";
        ui.statusText.textContent = "Listening...";
        ui.statusText.className = "status-text text-green";
        ui.micRing.style.boxShadow = '0 0 30px rgba(168,85,247,1)';
        ui.micBtn.style.transform = 'scale(1.1)';
        ui.micBtn.disabled = false;
        ui.btnFinish.disabled = false;
        ui.clueInstruction.textContent = "YOUR TURN — SPEAK YOUR GUESS";
    }

    function stopRecordingAndAnalyze() {
        if (!state.isRecording) return;
        stopRecording();
        analyzeGuess();
    }

    function stopRecording() {
        state.isRecording = false;
        ui.micRing.style.boxShadow = '0 0 30px rgba(168,85,247,0.2), inset 0 0 20px rgba(168,85,247,0.2)';
        ui.micBtn.style.transform = 'scale(1)';
        ui.statusText.textContent = "Processing...";
        ui.statusText.className = "status-text text-purple";
        if (recognition) {
            try { recognition.stop(); } catch(e) {}
        }
    }

    // --- AI ANALYSIS ---
    function analyzeGuess() {
        if (!state.roundActive) return;
        
        state.guessCount++;
        const playerText = state.transcript.trim().toUpperCase();
        
        if (playerText.includes(state.targetWord)) {
            handleResult(true, playerText);
        } else {
            handleResult(false, playerText);
        }
    }

    function handleResult(isCorrect, spokenText) {
        if (isCorrect) {
            state.roundActive = false;
            clearInterval(state.timerInterval);
            
            let xpGained = state.guessCount === 1 ? 50 : 30; 
            let coinsGained = 20;
            let timeBonus = Math.floor(state.timeLeft / 2); // Dynamic time bonus
            
            state.xp += xpGained + timeBonus;
            state.coins += coinsGained;
            state.score += xpGained + timeBonus;
            
            playSuccessSound();
            
            ui.resultText.innerHTML = `
                <span class="text-green"><i class="fa-solid fa-check"></i> CORRECT!</span><br>
                <span style="font-size:0.8rem; font-weight:normal; color:#cbd5e1">Target word: ${state.targetWord}</span><br>
                <span style="font-size:0.8rem; font-weight:normal; color:#cbd5e1">Your answer: ${spokenText}</span>
            `;
            ui.resultText.className = "chat-bubble dark-border";
            ui.resultText.style.borderColor = "var(--neon-green)";
            
            updatePerformance(true, spokenText);
            updateStatsUI();
            updateProgressUI();
            
            speakAI("Good job! That's correct. You earned " + (xpGained + timeBonus) + " XP.", () => {
                startNextRound();
            });
            
        } else {
            ui.resultText.innerHTML = `
                <span class="text-red"><i class="fa-solid fa-xmark"></i> INCORRECT</span><br>
                <span style="font-size:0.8rem; font-weight:normal; color:#cbd5e1">Your answer: ${spokenText || 'Nothing heard'}</span><br>
                <span style="font-size:0.8rem; font-weight:normal; color:#cbd5e1">Try again!</span>
            `;
            ui.resultText.className = "chat-bubble dark-border";
            ui.resultText.style.borderColor = "var(--neon-red)";
            updatePerformance(false, spokenText);
            
            if (state.timeLeft > 0) {
                speakAI("Good try! That's not the target word. Listen carefully and try again.", () => {
                    if(state.timeLeft > 0 && state.roundActive) startRecording();
                });
            }
        }
    }

    function updatePerformance(success, spokenText) {
        // Pronunciation: based on SpeechRecognition API confidence (0.0 to 1.0)
        let pronScore = Math.floor((state.lastConfidence || 0.8) * 100);
        if (!success) pronScore = Math.max(10, pronScore - 30);

        // Fluency: based on how fast they answered (timeLeft)
        let timeRatio = state.timeLeft / 20; // 0.0 to 1.0
        let fluencyScore = Math.floor(40 + (timeRatio * 60));

        // Confidence: slightly varied from Pronunciation
        let confScore = Math.min(100, pronScore + Math.floor(Math.random() * 10 - 5));

        // Vocabulary: based on how many unique/total words they spoke
        let words = (spokenText || "").split(' ').filter(w => w.trim().length > 0);
        let wordCount = words.length;
        let vocabScore = Math.min(100, 30 + (wordCount * 15));

        // Accuracy: how precise the answer was
        let accuracyScore = 0;
        if (success) {
            // If they said ONLY the target word, 100%. If they rambled, it drops.
            let extraWords = wordCount > 0 ? wordCount - 1 : 0;
            accuracyScore = Math.max(50, 100 - (extraWords * 5));
        } else {
            accuracyScore = Math.floor(Math.random() * 30) + 10;
        }

        // Grammar: baseline derived from accuracy and vocab
        let grammarScore = Math.floor((vocabScore + accuracyScore) / 2);

        // Helper to bound values between 5% and 100%
        const bound = (val) => Math.max(5, Math.min(100, val));

        const scores = {
            'pronunciation': bound(pronScore),
            'grammar': bound(grammarScore),
            'fluency': bound(fluencyScore),
            'confidence': bound(confScore),
            'vocabulary': bound(vocabScore),
            'accuracy': bound(accuracyScore)
        };

        for (const [metric, val] of Object.entries(scores)) {
            document.getElementById(`perf-val-${metric}`).textContent = `${val}%`;
            document.getElementById(`perf-bar-${metric}`).style.width = `${val}%`;
        }
    }

    // --- ACTION BUTTONS ---
    ui.btnHint.addEventListener('click', () => {
        if (!state.roundActive) return;
        if (state.hintsLeft > 0 && state.coins >= 3) {
            state.hintsLeft--;
            state.coins -= 3;
            updateStatsUI();
            ui.hintCost.textContent = state.hintsLeft;
            ui.aiMessage.textContent = `Hint: ${state.targetHint}`;
            speakAI(ui.aiMessage.textContent);
        } else {
            alert("Not enough coins or hints!");
        }
    });

    ui.btnReplay.addEventListener('click', () => {
        if (!state.roundActive) return;
        speakAI(ui.aiMessage.textContent);
    });

    ui.btnSkip.addEventListener('click', () => {
        if (!state.roundActive) return;
        if (confirm("Are you sure you want to skip this round? You will lose a life.")) {
            clearInterval(state.timerInterval);
            if(state.isRecording) stopRecording();
            state.lives -= 1;
            state.roundActive = false;
            updateStatsUI();
            updateProgressUI();
            if (state.lives <= 0) {
                endGame(false);
            } else {
                startNextRound();
            }
        }
    });

    ui.btnNext.addEventListener('click', () => {
        // Start game button
        if (state.round === 0) {
            initGame();
        }
    });

    // --- GAME OVER ---
    function endGame(victory) {
        state.roundActive = false;
        clearInterval(state.timerInterval);
        if(state.isRecording) stopRecording();
        
        ui.gameOverOverlay.classList.remove('hidden');
        if (victory) {
            ui.gameOverTitle.textContent = "GAME COMPLETE";
            ui.gameOverTitle.className = "glow-title";
            ui.gameOverSubtitle.textContent = "5 / 5 Rounds Finished";
            synth.speak(new SpeechSynthesisUtterance("Game complete. Excellent work."));
        } else {
            ui.gameOverTitle.textContent = "GAME OVER";
            ui.gameOverTitle.className = "glow-title text-red";
            ui.gameOverSubtitle.textContent = "Out of lives!";
            synth.speak(new SpeechSynthesisUtterance("Game over. Try again."));
        }
        
        ui.finalXp.textContent = state.xp;
        ui.finalCoins.textContent = state.coins;
        ui.finalScore.textContent = state.score;
    }

    ui.btnPlayAgain.addEventListener('click', () => {
        initGame();
    });

});