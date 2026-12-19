document.addEventListener('DOMContentLoaded', () => {

    // --- STATE MANAGEMENT ---
    let gameState = {
        level: parseInt(localStorage.getItem('ws_level')) || 1,
        question: parseInt(localStorage.getItem('ws_question')) || 1,
        xp: parseInt(localStorage.getItem('ws_xp')) || 0,
        coins: parseInt(localStorage.getItem('ws_coins')) || 250,
        streak: parseInt(localStorage.getItem('ws_streak')) || 12,
        revealedIndices: []
    };

    function saveState() {
        localStorage.setItem('ws_level', gameState.level);
        localStorage.setItem('ws_question', gameState.question);
        localStorage.setItem('ws_xp', gameState.xp);
        localStorage.setItem('ws_coins', gameState.coins);
        localStorage.setItem('ws_streak', gameState.streak);
    }

    // --- WORD BANK ENGINE ---
    const words = {
        beginner: ['SCHOOL', 'HOUSE', 'APPLE', 'WATER', 'TRAIN', 'RIVER', 'BREAD', 'CHAIR', 'TABLE', 'PLANT'],
        intermediate: ['TEACHER', 'GARDEN', 'MARKET', 'GUITAR', 'BOTTLE', 'WINDOW', 'DOCTOR', 'ANIMAL', 'FLOWER', 'SUMMER'],
        advanced: ['UNIVERSITY', 'BICYCLE', 'ELEPHANT', 'UMBRELLA', 'HOSPITAL', 'ADVENTURE', 'MOUNTAIN', 'COMPUTER', 'FESTIVAL', 'ASTRONAUT']
    };
    const hintsDict = {
        'SCHOOL': ['You go here to learn.', 'It has classrooms and teachers.', 'Children and students come here.'],
        'HOUSE': ['People live inside it.', 'It has doors and windows.', 'A family’s home.'],
        'APPLE': ['A red or green fruit.', 'Keeps the doctor away.', 'Grows on trees.'],
        'WATER': ['Clear liquid.', 'You drink it when thirsty.', 'Makes up the ocean.'],
        'TRAIN': ['Runs on tracks.', 'Has many cars.', 'Choo choo!'],
        'RIVER': ['Flows to the sea.', 'Contains fresh water.', 'Has banks on its sides.'],
        'BREAD': ['Baked food made of flour.', 'Used to make a sandwich.', 'You can toast it.'],
        'CHAIR': ['Furniture for sitting.', 'Has four legs and a back.', 'Often pushed under a table.'],
        'TABLE': ['Has a flat top and legs.', 'You eat meals on it.', 'Found in a dining room.'],
        'PLANT': ['Grows in the ground.', 'Needs water and sunlight.', 'Has green leaves.'],
        'TEACHER': ['Works in a school.', 'Helps you learn.', 'Gives homework.'],
        'GARDEN': ['Full of plants.', 'Has flowers and dirt.', 'You water it outside.'],
        'MARKET': ['Place to buy food.', 'Has many stalls.', 'Grocery shopping.'],
        'GUITAR': ['A musical instrument.', 'Has six strings.', 'You strum or pluck it.'],
        'BOTTLE': ['Holds liquids.', 'Has a narrow neck.', 'Can be made of glass or plastic.'],
        'WINDOW': ['Let\'s light into a room.', 'Made of glass.', 'You look through it.'],
        'DOCTOR': ['A medical professional.', 'Helps you when you are sick.', 'Works in a clinic or hospital.'],
        'ANIMAL': ['A living creature.', 'Not a plant or human.', 'Found in zoos or the wild.'],
        'FLOWER': ['Colorful part of a plant.', 'Smells nice.', 'Bees collect nectar from it.'],
        'SUMMER': ['The hottest season.', 'Comes after spring.', 'Time for swimming and beach trips.'],
        'UNIVERSITY': ['Higher education.', 'College campus.', 'Degrees are earned here.'],
        'BICYCLE': ['Has two wheels.', 'You pedal to move it.', 'A green way to travel.'],
        'ELEPHANT': ['A large grey animal.', 'Has a long trunk.', 'Found in Africa and Asia.'],
        'UMBRELLA': ['Protects you from rain.', 'You hold it over your head.', 'Can fold up.'],
        'HOSPITAL': ['Place for the sick and injured.', 'Has many doctors and nurses.', 'Where ambulances go.'],
        'ADVENTURE': ['An exciting experience.', 'Often involves travel or risk.', 'Exploring the unknown.'],
        'MOUNTAIN': ['A very tall landform.', 'Has a peak.', 'People climb it or ski on it.'],
        'FESTIVAL': ['A celebration or party.', 'Often has music and food.', 'A community event.'],
        'ASTRONAUT': ['Travels into space.', 'Wears a special suit.', 'Works on a rocket or space station.'],
        'COMPUTER': ['Electronic device.', 'Has a keyboard and screen.', 'You browse the internet on it.']
    };

    let currentWordObj = null;

    function generateQuestion(level) {
        let tier = 'beginner';
        if (level > 50 && level <= 150) tier = 'intermediate';
        if (level > 150) tier = 'advanced';

        const list = words[tier];
        const wordStr = list[(level + gameState.question) % list.length];
        
        let hints = hintsDict[wordStr] || ['A word in English.', 'Think carefully.', 'You can do it!'];

        let scrambledArr = wordStr.split('');
        for (let i = scrambledArr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [scrambledArr[i], scrambledArr[j]] = [scrambledArr[j], scrambledArr[i]];
        }
        if (scrambledArr.join('') === wordStr) {
            scrambledArr.reverse();
        }

        return {
            word: wordStr,
            scrambled: scrambledArr,
            hints: hints
        };
    }


    // --- UI ELEMENTS ---
    const uiLevel = document.querySelector('.level-pill .pill-val');
    const uiStreak = document.querySelector('.streak-pill .pill-val');
    const uiXp = document.querySelector('.stat-pill:nth-child(2) .stat-val');
    const uiCoins = document.querySelector('.stat-pill:nth-child(1) .stat-val');
    const uiQuestionPill = document.querySelector('.question-pill');
    
    const tilesContainer = document.querySelector('.tiles-container');
    const blanksContainer = document.querySelector('.blanks-container');
    const hintCards = document.querySelectorAll('.hint-card');
    const hintSection = document.querySelector('.hint-section');
    
    const micBtn = document.querySelector('.mic-btn');
    const micInstruction = document.querySelector('.mic-instruction');
    const audioWaves = document.querySelectorAll('.audio-wave span');
    
    const feedbackBanner = document.querySelector('.feedback-banner');
    const feedbackTitle = document.querySelector('.feedback-title');
    const feedbackDesc = document.querySelector('.feedback-desc');
    
    const actionButtons = document.querySelector('.action-buttons');
    const btnTryAgain = document.querySelector('.btn-try-again');
    const btnNextWord = document.querySelector('.btn-next-word');
    
    const hearChallengeBtn = document.querySelector('.challenge-board');
    const levelCompleteModal = document.getElementById('levelCompleteModal');
    const btnContinueLevel = document.getElementById('btnContinueLevel');
    
    const btnQuit = document.getElementById('btnQuit');
    const scoreModal = document.getElementById('scoreModal');
    const btnResume = document.getElementById('btnResume');

    function updateHeaderStats() {
        if(uiLevel) uiLevel.textContent = `${gameState.level} / 500`;
        if(uiStreak) uiStreak.textContent = `${gameState.streak} Days`;
        if(uiXp) uiXp.textContent = gameState.xp;
        if(uiCoins) uiCoins.textContent = gameState.coins;
    }

    if (btnQuit) {
        btnQuit.addEventListener('click', () => {
            scoreModal.style.display = 'flex';
            document.getElementById('scoreModalLevel').textContent = gameState.level;
            document.getElementById('scoreModalXp').textContent = gameState.xp;
            document.getElementById('scoreModalCoins').textContent = gameState.coins;
        });
    }

    if (btnResume) {
        btnResume.addEventListener('click', () => {
            scoreModal.style.display = 'none';
        });
    }

    function loadQuestion() {
        gameState.revealedIndices = [];
        currentWordObj = generateQuestion(gameState.level);
        
        updateHeaderStats();
        if(uiQuestionPill) uiQuestionPill.textContent = `Question ${gameState.question} / 10`;

        tilesContainer.innerHTML = '';
        currentWordObj.scrambled.forEach(letter => {
            const div = document.createElement('div');
            div.className = 'tile';
            div.textContent = letter;
            tilesContainer.appendChild(div);
        });

        blanksContainer.innerHTML = '';
        currentWordObj.scrambled.forEach(() => {
            const div = document.createElement('div');
            div.className = 'blank';
            div.style.display = 'flex';
            div.style.justifyContent = 'center';
            div.style.alignItems = 'end';
            div.style.color = '#333';
            div.style.fontWeight = 'bold';
            div.style.fontSize = '1.2rem';
            div.style.paddingBottom = '2px';
            blanksContainer.appendChild(div);
        });

        if(hintCards.length >= 3) {
            hintCards[0].querySelector('.hint-text').textContent = currentWordObj.hints[0];
            hintCards[1].querySelector('.hint-text').textContent = currentWordObj.hints[1];
            hintCards[2].querySelector('.hint-text').textContent = currentWordObj.hints[2];
            // Reset hint visually
            hintCards[1].classList.remove('active');
            hintCards[1].style.opacity = '1';
            hintCards[2].classList.remove('active');
            hintCards[2].style.opacity = '1';
        }

        // Manage visible sections
        hintSection.style.display = 'block';
        feedbackBanner.style.display = 'none';
        
        // Show action buttons at all times
        actionButtons.style.display = 'grid';
        btnTryAgain.style.display = 'flex';
        btnNextWord.style.display = 'flex';
        btnTryAgain.style.gridColumn = 'auto';
        btnNextWord.style.gridColumn = 'auto';
        
        micBtn.style.pointerEvents = 'auto';
        micInstruction.innerHTML = 'Tap the mic and <span class="green-text">speak</span> your answer';

        speakText(`Question ${gameState.question}. Unscramble these letters and say the word.`);
    }

    function speakText(text) {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.rate = 1.0;
            window.speechSynthesis.speak(utterance);
        }
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    let recognition;
    
    if (SpeechRecognition) {
        recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';
        
        recognition.onstart = function() {
            micBtn.style.transform = 'scale(1.1)';
            micBtn.style.background = 'linear-gradient(135deg, #ef4444, #b91c1c)';
            micBtn.style.borderColor = '#fca5a5';
            micBtn.style.boxShadow = '0 6px 15px rgba(220, 38, 38, 0.6)';
            micInstruction.innerHTML = '<span style="color:#ef4444;font-weight:900;">🔴 LISTENING...</span> Speak your answer';
            startWaveAnimation();
        };

        recognition.onspeechend = function() {
            recognition.stop();
            stopWaveAnimation();
        };

        recognition.onresult = function(event) {
            const transcript = event.results[0][0].transcript;
            micInstruction.innerHTML = `You said: <strong>"${transcript}"</strong>`;
            evaluateAnswer(transcript);
        };

        recognition.onerror = function(event) {
            stopWaveAnimation();
            micInstruction.innerHTML = 'Didn\'t hear an answer. Try again.';
        };
    } else {
        micInstruction.textContent = "Speech Recognition not supported in this browser.";
    }

    micBtn.addEventListener('click', () => {
        if (recognition) {
            try {
                recognition.start();
            } catch(e) {
                console.log(e);
            }
        }
    });

    let waveInterval;
    function startWaveAnimation() {
        waveInterval = setInterval(() => {
            audioWaves.forEach(span => {
                span.style.height = `${Math.floor(Math.random() * 35) + 5}px`;
            });
        }, 100);
    }
    
    function stopWaveAnimation() {
        clearInterval(waveInterval);
        micBtn.style.transform = 'scale(1)';
        micBtn.style.background = 'linear-gradient(135deg, #4ade80, #16a34a)';
        micBtn.style.borderColor = '#bbf7d0';
        micBtn.style.boxShadow = '0 6px 15px rgba(22, 163, 74, 0.4)';
        const defaultHeights = [6, 12, 18, 10, 5];
        audioWaves.forEach((span, index) => {
            span.style.height = `${defaultHeights[index % 5]}px`;
        });
    }

    function evaluateAnswer(spokenWord) {
        const normalizedSpoken = spokenWord.toLowerCase().replace(/[^a-z]/g, '').trim();
        const normalizedTarget = currentWordObj.word.toLowerCase();
        
        micBtn.style.pointerEvents = 'none';
        
        // Hide hints and show buttons
        hintSection.style.display = 'none';
        actionButtons.style.display = 'grid';

        if (normalizedSpoken === normalizedTarget || spokenWord.toLowerCase().includes(normalizedTarget)) {
            feedbackBanner.style.display = 'flex';
            feedbackBanner.style.background = 'linear-gradient(to right, rgba(6, 78, 59, 0.85), rgba(2, 44, 34, 0.85))';
            feedbackTitle.innerHTML = 'CORRECT! 🎉';
            feedbackTitle.style.color = '#4ade80';
            feedbackDesc.innerHTML = `Great job! The word is <span class="correct-word">${currentWordObj.word}</span>`;
            
            gameState.xp += 20;
            gameState.coins += 10;
            saveState();
            updateHeaderStats();

            speakText(`Correct! Great job. The word is ${currentWordObj.word}.`);

            btnNextWord.style.display = 'flex';
            btnNextWord.style.gridColumn = '1 / -1';
            btnTryAgain.style.display = 'none';
        } else {
            feedbackBanner.style.display = 'flex';
            feedbackBanner.style.background = 'linear-gradient(to right, rgba(127, 29, 29, 0.85), rgba(69, 10, 10, 0.85))';
            feedbackTitle.innerHTML = 'NOT QUITE! ❌';
            feedbackTitle.style.color = '#f87171';
            feedbackDesc.innerHTML = `You said <strong>${spokenWord}</strong>.<br>The word is <span class="correct-word" style="background:#991b1b;">${currentWordObj.word}</span>`;
            
            speakText(`Not quite. The correct word is ${currentWordObj.word}. Try to remember the clues.`);

            btnTryAgain.style.display = 'flex';
            btnTryAgain.style.gridColumn = '1 / -1';
            btnNextWord.style.display = 'none';
        }
    }

    btnNextWord.addEventListener('click', () => {
        if (gameState.question >= 10) {
            showLevelComplete();
        } else {
            gameState.question++;
            saveState();
            loadQuestion();
        }
    });

    btnTryAgain.addEventListener('click', () => {
        loadQuestion();
    });

    function showLevelComplete() {
        levelCompleteModal.style.display = 'flex';
        document.getElementById('modalLevelText').textContent = `Level ${gameState.level}`;
        document.getElementById('modalXp').textContent = `+180`;
        document.getElementById('modalCoins').textContent = `+80`;
        speakText(`Level ${gameState.level} complete! Outstanding work.`);
        
        gameState.xp += 180;
        gameState.coins += 80;
        gameState.level++;
        gameState.question = 1;
        saveState();
        updateHeaderStats();
    }

    btnContinueLevel.addEventListener('click', () => {
        levelCompleteModal.style.display = 'none';
        loadQuestion();
    });

    if(hintCards.length >= 4) {
        hintCards[1].addEventListener('click', () => {
            if(gameState.coins >= 10 && !hintCards[1].classList.contains('active')) {
                gameState.coins -= 10;
                hintCards[1].classList.add('active');
                hintCards[1].style.opacity = '0.5';
                saveState();
                updateHeaderStats();
            } else if (gameState.coins < 10) {
                alert("Not enough coins!");
            }
        });
        
        hintCards[2].addEventListener('click', () => {
            if(gameState.coins >= 15 && !hintCards[2].classList.contains('active')) {
                gameState.coins -= 15;
                hintCards[2].classList.add('active');
                hintCards[2].style.opacity = '0.5';
                saveState();
                updateHeaderStats();
            } else if (gameState.coins < 15) {
                alert("Not enough coins!");
            }
        });

        hintCards[3].addEventListener('click', () => {
            if(gameState.coins >= 20) {
                let unrevealed = [];
                for(let i=0; i<currentWordObj.word.length; i++){
                    if(!gameState.revealedIndices.includes(i)) unrevealed.push(i);
                }
                
                if(unrevealed.length > 0) {
                    gameState.coins -= 20;
                    saveState();
                    updateHeaderStats();
                    
                    let idxToReveal = unrevealed[Math.floor(Math.random() * unrevealed.length)];
                    gameState.revealedIndices.push(idxToReveal);
                    
                    let blanks = document.querySelectorAll('.blank');
                    blanks[idxToReveal].textContent = currentWordObj.word[idxToReveal];
                }
            } else {
                alert("Not enough coins!");
            }
        });
    }

    hearChallengeBtn.addEventListener('click', () => {
        const letters = currentWordObj.scrambled.join(', ');
        speakText(`Your scrambled letters are ${letters}`);
    });

    setTimeout(loadQuestion, 500);
});
