document.addEventListener('DOMContentLoaded', () => {
    
    // Core Elements
    const btnStart = document.getElementById('btn-start');
    const btnQuit = document.getElementById('btn-quit');
    const btnPause = document.getElementById('btn-pause');
    const mainTime = document.getElementById('main-time');
    const mainTimerRing = document.getElementById('main-timer-ring');
    const miniTime = document.getElementById('mini-time');
    const miniTimeBar = document.getElementById('mini-time-bar');
    
    // Stats Elements
    const wordsSpokenEl = document.getElementById('words-spoken');
    const longestSentEl = document.getElementById('longest-sent');
    const comboValEl = document.getElementById('combo-val');
    const earnedXp = document.getElementById('earned-xp');
    const earnedCoins = document.getElementById('earned-coins');

    // STT Box
    const sttBox = document.getElementById('stt-box');
    const mainMicBtn = document.getElementById('main-mic-btn');
    const micIcon = document.getElementById('mic-icon');
    const statusText = document.getElementById('status-text');

    // Performance Bars
    const perfVals = {
        pronun: { valEl: document.getElementById('val-pronun'), barEl: document.getElementById('bar-pronun') },
        gram: { valEl: document.getElementById('val-gram'), barEl: document.getElementById('bar-gram') },
        vocab: { valEl: document.getElementById('val-vocab'), barEl: document.getElementById('bar-vocab') },
        fluen: { valEl: document.getElementById('val-fluen'), barEl: document.getElementById('bar-fluen') },
        conf: { valEl: document.getElementById('val-conf'), barEl: document.getElementById('bar-conf') }
    };

    // State Variables
    let gameState = 'idle'; // idle, intro, listening, paused, analyzing, feedback, result
    let timerInterval = null;
    let silenceTimeout = null;
    let analysisTimeout = null;
    let recognition = null;
    
    const totalTime = 15.0; // 15s per requirements
    let timeLeft = totalTime;
    let wordCount = 0;
    
    // SVG Circle Math
    const circleRadius = 100;
    const circumference = 2 * Math.PI * circleRadius;
    mainTimerRing.style.strokeDasharray = `${circumference} ${circumference}`;
    mainTimerRing.style.strokeDashoffset = 0;

    function setProgress(percent) {
        const offset = circumference - (percent / 100) * circumference;
        mainTimerRing.style.strokeDashoffset = offset;
    }

    function initUI() {
        setProgress(100);
        Object.keys(perfVals).forEach(key => {
            perfVals[key].valEl.textContent = `0%`;
            perfVals[key].barEl.style.width = `0%`;
        });
        wordsSpokenEl.textContent = '0';
        longestSentEl.innerHTML = `0 <small>words</small>`;
        comboValEl.textContent = '0';
        earnedXp.textContent = `+0 XP`;
        earnedCoins.textContent = `+0`;
        sttBox.innerHTML = '';
        mainTime.textContent = '00:15';
        miniTime.textContent = '00:15';
        miniTimeBar.style.width = '100%';
        mainTimerRing.style.stroke = "var(--neon-purple)";
        mainTime.style.color = "var(--neon-blue)";
        statusText.textContent = 'Tap to Start';
        statusText.classList.remove('analyzing');
        btnPause.innerHTML = '<i class="fa-solid fa-pause"></i> PAUSE';
    }
    
    function speakText(text, onComplete) {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel(); // Stop any ongoing speech
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.onend = () => {
                if (onComplete) onComplete();
            };
            utterance.onerror = (e) => {
                console.error("Speech synthesis error", e);
                if (onComplete) onComplete(); // ensure flow continues on error
            };
            window.speechSynthesis.speak(utterance);
        } else {
            console.warn("Speech Synthesis not supported");
            if (onComplete) setTimeout(onComplete, 500); // fallback delay
        }
    }
    
    function resetSilenceTimeout() {
        if (silenceTimeout) clearTimeout(silenceTimeout);
        if (gameState === 'listening') {
            silenceTimeout = setTimeout(() => {
                if(gameState === 'listening') {
                    handleSilenceTimeout();
                }
            }, 5000); // 5 seconds of silence
        }
    }

    function handleSilenceTimeout() {
        // Stop listening and show banner, do not score.
        gameState = 'feedback';
        if (recognition) {
            recognition.stop();
        }
        clearInterval(timerInterval);
        
        mainMicBtn.classList.remove('pulse');
        micIcon.className = 'fa-solid fa-microphone-slash';
        statusText.textContent = 'NO SPEECH DETECTED';
        statusText.classList.remove('analyzing');
        
        sttBox.innerHTML = `<div class="silence-banner"><i class="fa-solid fa-triangle-exclamation"></i> No speech detected. Please check your microphone.</div>`;
        
        btnStart.innerHTML = 'AI SPEAKING <i class="fa-solid fa-volume-high"></i>';
        btnStart.style.opacity = 0.5;
        btnStart.style.cursor = 'not-allowed';

        speakText("I didn't hear anything. Please check your microphone and try again.", () => {
            gameState = 'result';
            btnStart.innerHTML = 'RESTART <i class="fa-solid fa-rotate-right"></i>';
            btnStart.style.opacity = 1;
            btnStart.style.cursor = 'pointer';
        });
    }

    function startTimer() {
        timerInterval = setInterval(() => {
            timeLeft -= 0.1;
            
            if (timeLeft <= 0) {
                timeLeft = 0;
                stopListeningAndAnalyze();
            }
            
            // Format time
            let seconds = Math.ceil(timeLeft);
            let timeString = `00:${seconds.toString().padStart(2, '0')}`;
            
            mainTime.textContent = timeString;
            miniTime.textContent = timeString;
            
            let percentage = (timeLeft / totalTime) * 100;
            setProgress(percentage);
            miniTimeBar.style.width = `${percentage}%`;
            
            if (timeLeft <= 5) {
                mainTimerRing.style.stroke = "var(--neon-pink)";
                mainTime.style.color = "var(--neon-pink)";
            }

        }, 100);
    }

    function startListening() {
        // Setup Speech Recognition
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            alert("Your browser does not support the Web Speech API. Please use Google Chrome.");
            return;
        }

        gameState = 'listening';
        
        btnStart.innerHTML = 'RUNNING <i class="fa-solid fa-spinner fa-spin"></i>';
        btnStart.style.opacity = 0.5;
        btnStart.style.cursor = 'not-allowed';

        mainMicBtn.classList.add('pulse');
        micIcon.className = 'fa-solid fa-microphone';
        statusText.textContent = 'LISTENING...';
        statusText.classList.remove('analyzing');
        sttBox.innerHTML = '';
        
        timeLeft = totalTime;
        wordCount = 0;
        
        recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onstart = () => {
            resetSilenceTimeout();
        };

        recognition.onresult = (event) => {
            let finalTranscript = '';
            let interimTranscript = '';
            
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) {
                    finalTranscript += event.results[i][0].transcript;
                } else {
                    interimTranscript += event.results[i][0].transcript;
                }
            }
            
            const fullTranscript = finalTranscript + interimTranscript;
            
            // Highlight final words, just display interim
            sttBox.innerHTML = `<span class="highlight">${finalTranscript}</span><span>${interimTranscript}</span><span class="cursor"></span>`;
            
            // Calculate stats
            const words = fullTranscript.trim().split(/\s+/).filter(w => w.length > 0);
            wordCount = words.length;
            wordsSpokenEl.textContent = wordCount;
            
            // Find longest sentence (split by . ! ?)
            const sentences = fullTranscript.split(/[.!?]+/).map(s => s.trim()).filter(s => s.length > 0);
            let maxWords = 0;
            sentences.forEach(s => {
                const wCount = s.split(/\s+/).length;
                if (wCount > maxWords) maxWords = wCount;
            });
            longestSentEl.innerHTML = `${maxWords} <small>words</small>`;

            resetSilenceTimeout();
        };

        recognition.onerror = (event) => {
            console.error("Speech Recognition Error:", event.error);
            if(event.error === 'not-allowed' || event.error === 'audio-capture') {
                handleSilenceTimeout(); // Repurpose for mic error
                sttBox.innerHTML = `<div class="silence-banner"><i class="fa-solid fa-microphone-slash"></i> Microphone access denied or not found.</div>`;
            }
        };

        recognition.onend = () => {
            if (gameState === 'listening') {
                // If it ends abruptly but timer is still going and it wasn't silenced, restart it
                try {
                    recognition.start();
                } catch(e) {}
            }
        };

        try {
            recognition.start();
        } catch(e) {
            console.error(e);
        }

        startTimer();
    }

    function pauseListening() {
        if (gameState !== 'listening') return;
        gameState = 'paused';
        
        clearInterval(timerInterval);
        if (silenceTimeout) clearTimeout(silenceTimeout);
        if (recognition) {
            recognition.onend = null;
            recognition.stop();
        }
        
        mainMicBtn.classList.remove('pulse');
        statusText.textContent = 'PAUSED';
        btnPause.innerHTML = '<i class="fa-solid fa-play"></i> RESUME';
    }

    function resumeListening() {
        if (gameState !== 'paused') return;
        gameState = 'listening';
        
        mainMicBtn.classList.add('pulse');
        statusText.textContent = 'LISTENING...';
        btnPause.innerHTML = '<i class="fa-solid fa-pause"></i> PAUSE';
        
        if (recognition) {
            recognition.onend = () => {
                if (gameState === 'listening') {
                    try { recognition.start(); } catch(e) {}
                }
            };
            try { recognition.start(); } catch(e) {}
        }
        
        startTimer();
        resetSilenceTimeout();
    }

    function stopListeningAndAnalyze() {
        if (gameState !== 'listening' && gameState !== 'paused') return;
        gameState = 'analyzing';
        
        clearInterval(timerInterval);
        if (silenceTimeout) clearTimeout(silenceTimeout);
        if (recognition) {
            recognition.onend = null; // Prevent restart
            recognition.stop();
        }
        
        mainMicBtn.classList.remove('pulse');
        micIcon.className = 'fa-solid fa-spinner fa-spin';
        statusText.textContent = 'CALCULATING...';
        statusText.classList.add('analyzing');
        sttBox.innerHTML = sttBox.innerHTML.replace('<span class="cursor"></span>', '');
        
        // Simulate backend analysis delay
        analysisTimeout = setTimeout(() => {
            showResults();
        }, 2500);
    }

    function showResults() {
        if (gameState !== 'analyzing') return;
        
        micIcon.className = 'fa-solid fa-microphone';
        statusText.textContent = 'COMPLETED';
        statusText.classList.remove('analyzing');

        if (wordCount === 0) {
            // Did not speak anything but manually stopped
            sttBox.innerHTML = `<div class="silence-banner"><i class="fa-solid fa-triangle-exclamation"></i> No words detected to analyze.</div>`;
            
            gameState = 'feedback';
            btnStart.innerHTML = 'AI SPEAKING <i class="fa-solid fa-volume-high"></i>';
            btnStart.style.opacity = 0.5;
            btnStart.style.cursor = 'not-allowed';

            speakText("I didn't hear anything. Please check your microphone and try again.", () => {
                gameState = 'result';
                btnStart.innerHTML = 'RESTART <i class="fa-solid fa-rotate-right"></i>';
                btnStart.style.opacity = 1;
                btnStart.style.cursor = 'pointer';
            });
            return;
        }

        // Fake AI Evaluation Scores (Simulated backend)
        const finalScores = {
            pronun: Math.floor(Math.random() * 15) + 80,
            gram: Math.floor(Math.random() * 15) + 80,
            vocab: Math.floor(Math.random() * 15) + 80,
            fluen: Math.floor(Math.random() * 15) + 80,
            conf: Math.floor(Math.random() * 15) + 80
        };

        // Animate Bars
        Object.keys(perfVals).forEach(key => {
            let val = finalScores[key];
            perfVals[key].valEl.textContent = `${val}%`;
            perfVals[key].barEl.style.width = `${val}%`;
        });

        // Update Combo and Rewards based on ACTUAL word count
        const xpEarned = Math.floor(wordCount * 1.5 * 16);
        comboValEl.textContent = '16'; // Simulated x16 multiplier
        earnedXp.textContent = `+${xpEarned} XP`;
        earnedCoins.textContent = `+${Math.floor(wordCount * 0.8 * 16)}`;

        gameState = 'feedback';
        btnStart.innerHTML = 'AI SPEAKING <i class="fa-solid fa-volume-high"></i>';
        btnStart.style.opacity = 0.5;
        btnStart.style.cursor = 'not-allowed';
        
        let feedbackMessage = "";
        if (wordCount < 5) {
            feedbackMessage = "I barely heard you. Please try to speak more next time.";
        } else if (finalScores.fluen < 85) {
            feedbackMessage = `Good effort! You spoke ${wordCount} words. Try to speak a bit more fluently next time. You earned ${xpEarned} XP.`;
        } else {
            feedbackMessage = `Excellent job! You spoke continuously and clearly. You earned ${xpEarned} XP.`;
        }
        
        speakText(feedbackMessage, () => {
            gameState = 'result';
            btnStart.innerHTML = 'NEXT ROUND <i class="fa-solid fa-forward-step"></i>';
            btnStart.style.opacity = 1;
            btnStart.style.cursor = 'pointer';
        });
    }

    function startIntro() {
        gameState = 'intro';
        initUI();
        btnStart.innerHTML = 'AI SPEAKING <i class="fa-solid fa-volume-high"></i>';
        btnStart.style.opacity = 0.5;
        btnStart.style.cursor = 'not-allowed';
        
        mainMicBtn.classList.remove('pulse');
        micIcon.className = 'fa-solid fa-robot';
        statusText.textContent = 'AI IS SPEAKING...';
        
        speakText("Welcome to Time Trial! You have 15 seconds. Describe everything you see around you. Speak continuously and speak clearly. Get ready... Start!", () => {
            startListening();
        });
    }

    btnStart.addEventListener('click', () => {
        if (gameState === 'idle' || gameState === 'result') {
            startIntro();
        }
    });
    
    // Tap Mic to stop early (acting as STOP/SUBMIT)
    mainMicBtn.addEventListener('click', () => {
        if (gameState === 'listening' || gameState === 'paused') {
            stopListeningAndAnalyze();
        }
    });
    
    btnPause.addEventListener('click', () => {
        if (gameState === 'listening') {
            pauseListening();
        } else if (gameState === 'paused') {
            resumeListening();
        }
    });

    btnQuit.addEventListener('click', () => {
        if (gameState === 'listening' || gameState === 'paused') {
            stopListeningAndAnalyze();
        } else {
            window.location.href = '../../index.html';
        }
    });

    // Initial setup
    initUI();
});
