// Game questions - 50 levels
const questions = [
   
    {
        question: "What is the name of the Dursleys' son?",
        answer: "DUDLEY",
        hint: "He gets a pig's tail.",
        letters: ["D", "U", "D", "L", "E", "Y", "H", "A"]
    },
    {
        question: "Where does Harry live before Hogwarts?",
        answer: "PRIVETDRIVE",
        hint: "Number 4.",
        letters: ["P", "R", "I", "V", "E", "T", "D", "R", "I", "V", "E"]
    },
    {
        question: "What animal does Harry first speak to?",
        answer: "SNAKE",
        hint: "At the zoo.",
        letters: ["S", "N", "A", "K", "E", "B", "O", "A"]
    },
    {
        question: "Who delivers Harry's Hogwarts letter?",
        answer: "HAGRID",
        hint: "The Keeper of Keys and Grounds.",
        letters: ["H", "A", "G", "R", "I", "D", "O", "W", "L"]
    },
    {
        question: "What is the name of the wizarding pub?",
        answer: "LEAKYCAULDRON",
        hint: "Entrance to Diagon Alley.",
        letters: ["L", "E", "A", "K", "Y", "C", "A", "U", "L", "D", "R", "O", "N"]
    },
    {
        question: "What is the name of the wizarding bank?",
        answer: "GRINGOTTS",
        hint: "Run by goblins.",
        letters: ["G", "R", "I", "N", "G", "O", "T", "T", "S", "A", "B"]
    },
    {
        question: "Who is the wandmaker in Diagon Alley?",
        answer: "OLLIVANDER",
        hint: "The wand chooses the wizard.",
        letters: ["O", "L", "L", "I", "V", "A", "N", "D", "E", "R"]
    },
    {
        question: "What is the core of Harry's wand?",
        answer: "PHOENIXFEATHER",
        hint: "From Fawkes.",
        letters: ["P", "H", "O", "E", "N", "I", "X", "F", "E", "A", "T", "H", "R"]
    },
    {
        question: "What platform does the Hogwarts Express leave from?",
        answer: "NINEANDTHREEQUARTERS",
        hint: "Between platforms 9 and 10.",
        letters: ["N", "I", "N", "E", "A", "N", "D", "T", "H", "R", "E", "E", "Q", "U", "A", "R", "T", "E", "R", "S"]
    },
    {
        question: "What is the name of Ron's pet rat?",
        answer: "SCABBERS",
        hint: "He's been in the family for years.",
        letters: ["S", "C", "A", "B", "B", "E", "R", "S", "P", "T"]
    },
    {
        question: "What house does the Sorting Hat want to put Harry in first?",
        answer: "SLYTHERIN",
        hint: "The house of the serpent.",
        letters: ["S", "L", "Y", "T", "H", "E", "R", "I", "N", "G"]
    },
    {
        question: "Who is the Potions Master?",
        answer: "SNAPE",
        hint: "Head of Slytherin house.",
        letters: ["S", "N", "A", "P", "E", "H", "G", "R"]
    },
    {
        question: "What is the name of the school's poltergeist?",
        answer: "PEEVES",
        hint: "Loves to cause mischief.",
        letters: ["P", "E", "E", "V", "E", "S", "G", "H"]
    },
    {
        question: "What is the name of Filch's cat?",
        answer: "MRSNORRIS",
        hint: "The caretaker's companion.",
        letters: ["M", "R", "S", "N", "O", "R", "R", "I", "S"]
    },
    {
        question: "What is the name of the three-headed dog?",
        answer: "FLUFFY",
        hint: "Guards the trapdoor.",
        letters: ["F", "L", "U", "F", "F", "Y", "A", "B"]
    },
    {
        question: "What subject does Professor McGonagall teach?",
        answer: "TRANSFIGURATION",
        hint: "Changing one thing into another.",
        letters: ["T", "R", "A", "N", "S", "F", "I", "G", "U", "R", "A", "T", "I", "O", "N"]
    },
    {
        question: "What is the name of Neville's toad?",
        answer: "TREVOR",
        hint: "He is always losing him.",
        letters: ["T", "R", "E", "V", "O", "R", "N", "L"]
    },
    {
        question: "What position does Harry play in Quidditch?",
        answer: "SEEKER",
        hint: "He has to catch the Golden Snitch.",
        letters: ["S", "E", "E", "K", "E", "R", "A", "B"]
    },
    {
        question: "What does the Mirror of Erised show?",
        answer: "DESIRE",
        hint: "The deepest, most desperate ... of our hearts.",
        letters: ["D", "E", "S", "I", "R", "E", "H", "O", "P"]
    },
    {
        question: "Who is the creator of the Philosopher's Stone?",
        answer: "NICOLASFLAMEL",
        hint: "A famous alchemist.",
        letters: ["N", "I", "C", "O", "L", "A", "S", "F", "L", "A", "M", "E", "L"]
    },
    {
        question: "What kind of creature is Norbert?",
        answer: "DRAGON",
        hint: "A Norwegian Ridgeback.",
        letters: ["D", "R", "A", "G", "O", "N", "L", "Z"]
    },
    {
        question: "Where is the Philosopher's Stone hidden?",
        answer: "MIRROROFERISED",
        hint: "Only someone who wanted to find it, but not use it, could get it.",
        letters: ["M", "I", "R", "R", "O", "R", "O", "F", "E", "R", "I", "S", "E", "D"]
    },
    {
        question: "Who is the Defence Against the Dark Arts teacher?",
        answer: "QUIRRELL",
        hint: "He wears a turban.",
        letters: ["Q", "U", "I", "R", "R", "E", "L", "L", "S", "N"]
    },
    {
        question: "What is the name of the dangerous plant in the dungeons?",
        answer: "DEVILSSNARE",
        hint: "It hates sunlight.",
        letters: ["D", "E", "V", "I", "L", "S", "S", "N", "A", "R", "E"]
    },
    {
        question: "What is the final challenge to get to the stone?",
        answer: "POTIONS",
        hint: "A logic puzzle created by Snape.",
        letters: ["P", "O", "T", "I", "O", "N", "S", "L", "G"]
    },
    {
        question: "Who was on the back of Professor Quirrell's head?",
        answer: "VOLDEMORT",
        hint: "The Dark Lord.",
        letters: ["V", "O", "L", "D", "E", "M", "O", "R", "T", "Q"]
    },
    {
        question: "What is the name of the game played with enchanted keys?",
        answer: "WIZARDSCHESS",
        hint: "Ron is an expert at it.",
        letters: ["W", "I", "Z", "A", "R", "D", "S", "C", "H", "E", "S", "S"]
    },
    {
        question: "What is the name of the centaur who saves Harry in the forest?",
        answer: "FIRENZE",
        hint: "He is cast out of his herd for helping Harry.",
        letters: ["F", "I", "R", "E", "N", "Z", "E", "B", "A"]
    },
    {
        question: "What is the name of the ghost of Gryffindor Tower?",
        answer: "NEARLYHEADLESSNICK",
        hint: "Sir Nicholas.",
        letters: ["N", "E", "A", "R", "L", "Y", "H", "E", "A", "D", "L", "E", "S", "S", "N", "I", "C", "K"]
    },
    {
        question: "What is the name of the ghost of Slytherin House?",
        answer: "BLOODYBARON",
        hint: "Covered in silver blood.",
        letters: ["B", "L", "O", "O", "D", "Y", "B", "A", "R", "O", "N"]
    },
    {
        question: "What is the name of the sweet that has a live frog inside?",
        answer: "CHOCOLATEFROG",
        hint: "Comes with a famous witch or wizard card.",
        letters: ["C", "H", "O", "C", "O", "L", "A", "T", "E", "F", "R", "O", "G"]
    },
    {
        question: "What is the name of the flavour of every bean?",
        answer: "BERTIEBOTTS",
        hint: "Every Flavour Beans.",
        letters: ["B", "E", "R", "T", "I", "E", "B", "O", "T", "T", "S"]
    },
    {
        question: "What is the name of the spell to unlock doors?",
        answer: "ALOHOMORA",
        hint: "Hermione uses it on the third-floor corridor door.",
        letters: ["A", "L", "O", "H", "O", "M", "O", "R", "A", "B", "C"]
    },
    {
        question: "What is the name of the spell to make objects fly?",
        answer: "WINGARDIUMLEVIOSA",
        hint: "It's Levio-sa, not Levio-sar.",
        letters: ["W", "I", "N", "G", "A", "R", "D", "I", "U", "M", "L", "E", "V", "I", "O", "S", "A"]
    },
    {
        question: "What is the name of the troll Harry and Ron fight?",
        answer: "MOUNTAIN",
        hint: "In the girls' bathroom on Halloween.",
        letters: ["M", "O", "U", "N", "T", "A", "I", "N", "T", "R"]
    },
    {
        question: "What is the name of the magical object that reminds you of things you've forgotten?",
        answer: "REMEMBRALL",
        hint: "Neville receives one from his grandmother.",
        letters: ["R", "E", "M", "E", "M", "B", "R", "A", "L", "L"]
    },
    {
        question: "What is the name of the referee at the Quidditch match?",
        answer: "MADAMHOOCH",
        hint: "She also teaches flying lessons.",
        letters: ["M", "A", "D", "A", "M", "H", "O", "O", "C", "H"]
    },
    {
        question: "What is the name of the book about the Philosopher's Stone?",
        answer: "ANCIENTRUNES",
        hint: "Hermione gets it from the library.",
        letters: ["A", "N", "C", "I", "E", "N", "T", "R", "U", "N", "E", "S"]
    },
    {
        question: "What is the name of the dog that Hagrid buys in the Leaky Cauldron?",
        answer: "FANG",
        hint: "A boarhound.",
        letters: ["F", "A", "N", "G", "B", "O", "A", "R"]
    },
    {
        question: "What is the name of the centaur who is against humans?",
        answer: "BANE",
        hint: "He argues with Firenze.",
        letters: ["B", "A", "N", "E", "R", "O", "N", "A"]
    },
    {
        question: "What is the name of the Gringotts vault where the Philosopher's Stone was kept?",
        answer: "SEVENHUNDREDANDTHIRTEEN",
        hint: "Vault 713.",
        letters: ["S", "E", "V", "E", "N", "H", "U", "N", "D", "R", "E", "D", "A", "N", "D", "T", "H", "I", "R", "T", "E", "E", "N"]
    },
    {
        question: "What is the name of the Weasley twin who is older?",
        answer: "FRED",
        hint: "George's twin.",
        letters: ["F", "R", "E", "D", "G", "O", "R", "G"]
    },
    {
        question: "What is the name of the Weasley twin who is younger?",
        answer: "GEORGE",
        hint: "Fred's twin.",
        letters: ["G", "E", "O", "R", "G", "E", "F", "R", "D"]
    },
    {
        question: "What is the name of the Gryffindor prefect?",
        answer: "PERCY",
        hint: "Ron's older brother.",
        letters: ["P", "E", "R", "C", "Y", "W", "E", "A", "S"]
    },
    {
        question: "What is the name of the Slytherin Quidditch captain?",
        answer: "MARCUSFLINT",
        hint: "A particularly nasty Slytherin.",
        letters: ["M", "A", "R", "C", "U", "S", "F", "L", "I", "N", "T"]
    },
    {
        question: "What is the name of the Gryffindor Quidditch captain?",
        answer: "OLIVERWOOD",
        hint: "He is obsessed with winning the Quidditch Cup.",
        letters: ["O", "L", "I", "V", "E", "R", "W", "O", "O", "D"]
    },
    {
        question: "What is the name of the shop where Harry buys his robes?",
        answer: "MADAMMALKINS",
        hint: "Robes for All Occasions.",
        letters: ["M", "A", "D", "A", "M", "M", "A", "L", "K", "I", "N", "S"]
    },
    {
        question: "What is the name of the shop where Harry buys his books?",
        answer: "FLOURISHANDBLOTTS",
        hint: "A bookshop in Diagon Alley.",
        letters: ["F", "L", "O", "U", "R", "I", "S", "H", "A", "N", "D", "B", "L", "O", "T", "T", "S"]
    },
    {
        question: "What is the name of the shop where Harry buys his cauldron?",
        answer: "POTAGES",
        hint: "Cauldron Shop.",
        letters: ["P", "O", "T", "A", "G", "E", "S", "C", "L"]
    },
    {
        question: "What is the name of the owl emporium?",
        answer: "EEYLOPS",
        hint: "Owl Emporium.",
        letters: ["E", "E", "Y", "L", "O", "P", "S", "O", "W"]
    }
];




// Game state
let currentLevel = 0;
let lives = 40;
let score = 0;
let timer = 60;
let timerInterval;
let currentAnswer = "";
let usedLetters = [];
let hintsUsed = 0;

// Initialize game
function initGame() {
    loadLevel();
    startTimer();
}

function loadLevel() {
    if (currentLevel >= questions.length) {
        showGameComplete();
        return;
    }

    const question = questions[currentLevel];
    currentAnswer = "";
    usedLetters = [];
    
    document.getElementById('question').textContent = question.question;
    document.getElementById('levelDisplay').textContent = currentLevel + 1;
    
    // Reset hint box
    const hintBox = document.getElementById('hintBox');
    hintBox.textContent = '💡 Tap the hint button for a clue';
    hintBox.classList.remove('show');
    
    setupWordDisplay(question.answer);
    setupLetters(question.letters);
    resetTimer();
}

function setupWordDisplay(answer) {
    const wordDisplay = document.getElementById('wordDisplay');
    wordDisplay.innerHTML = '';
    
    for (let i = 0; i < answer.length; i++) {
        const letterDiv = document.createElement('div');
        letterDiv.className = 'word-letter';
        letterDiv.dataset.letter = answer[i];
        letterDiv.dataset.position = i;
        
        // Show some letters initially (first letter and random letters)
        if (i === 0 || Math.random() < 0.3) {
            letterDiv.textContent = answer[i];
            letterDiv.classList.add('filled');
            letterDiv.style.opacity = '0.6';
            letterDiv.style.background = 'linear-gradient(135deg, #74b9ff, #0984e3)';
        } else {
            letterDiv.textContent = '';
        }
        
        wordDisplay.appendChild(letterDiv);
    }
}

function setupLetters(letters) {
    const container = document.getElementById('lettersContainer');
    container.innerHTML = '';
    
    // Shuffle letters
    const shuffled = [...letters].sort(() => Math.random() - 0.5);
    
    shuffled.forEach(letter => {
        const btn = document.createElement('button');
        btn.className = 'letter-btn';
        btn.textContent = letter;
        btn.onclick = () => selectLetter(btn, letter);
        container.appendChild(btn);
    });
}

function selectLetter(btn, letter) {
    if (btn.classList.contains('used')) return;
    
    btn.classList.add('used');
    currentAnswer += letter;
    
    // Check if letter exists in answer
    const targetAnswer = questions[currentLevel].answer;
    const wordLetters = document.querySelectorAll('.word-letter');
    let letterFound = false;
    
    wordLetters.forEach((wordLetter, index) => {
        if (wordLetter.dataset.letter === letter && !wordLetter.classList.contains('filled')) {
            if (targetAnswer[index] === letter) {
                wordLetter.textContent = letter;
                wordLetter.classList.add('filled');
                wordLetter.style.opacity = '1';
                wordLetter.style.background = 'linear-gradient(135deg, #51cf66, #40c057)';
                letterFound = true;
                btn.classList.add('correct');
                score += 10;
                updateScore();
            }
        }
    });
    
    if (!letterFound) {
        btn.classList.add('wrong');
        lives--;
        updateLives();
        
        if (lives <= 0) {
            showGameOver();
            return;
        }
    }
    
    // Check if word is complete (excluding pre-filled letters)
    const emptyLetters = document.querySelectorAll('.word-letter:not([style*="opacity: 0.6"])');
    const filledLetters = Array.from(emptyLetters).filter(letter => letter.classList.contains('filled'));
    
    if (filledLetters.length === emptyLetters.length) {
        setTimeout(() => {
            score += timer * 2; // Bonus for remaining time
            updateScore();
            showLevelComplete();
        }, 500);
    }
}

function showHint() {
    const hintBox = document.getElementById('hintBox');
    hintBox.textContent = `💡 ${questions[currentLevel].hint}`;
    hintBox.classList.add('show');
    hintsUsed++;
    score = Math.max(0, score - 20); // Penalty for using hint
    updateScore();
}

function skipQuestion() {
    document.getElementById('skipConfirm').classList.add('show');
}

function confirmSkip() {
    lives--;
    updateLives();
    
    if (lives <= 0) {
        showGameOver();
    } else {
        currentLevel++;
        loadLevel();
    }
    closeSkipConfirm();
}

function closeSkipConfirm() {
    document.getElementById('skipConfirm').classList.remove('show');
}

function startTimer() {
    timerInterval = setInterval(() => {
        timer--;
        updateTimer();
        
        if (timer <= 0) {
            lives--;
            updateLives();
            
            if (lives <= 0) {
                showGameOver();
            } else {
                currentLevel++;
                loadLevel();
            }
        }
    }, 1000);
}

function resetTimer() {
    timer = 60;
    updateTimer();
}

function updateTimer() {
    const timerDisplay = document.getElementById('timerDisplay');
    timerDisplay.textContent = timer;
    
    if (timer <= 10) {
        timerDisplay.parentElement.style.animation = 'pulse 1s infinite';
    } else {
        timerDisplay.parentElement.style.animation = 'none';
    }
}

// Add pulse animation
const pulseKeyframes = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
`;

const style = document.createElement('style');
style.textContent = pulseKeyframes;
document.head.appendChild(style);

function updateLives() {
    document.getElementById('livesDisplay').textContent = lives;
}

function updateScore() {
    document.getElementById('scoreDisplay').textContent = score;
}

function showGameOver() {
    clearInterval(timerInterval);
    document.getElementById('finalScore').textContent = score;
    document.getElementById('gameOver').classList.add('show');
}

function showLevelComplete() {
    clearInterval(timerInterval);
    document.getElementById('levelComplete').classList.add('show');
}

function showGameComplete() {
    clearInterval(timerInterval);
    document.getElementById('gameCompleteScore').textContent = score;
    document.getElementById('gameComplete').classList.add('show');
}

function nextLevel() {
    document.getElementById('levelComplete').classList.remove('show');
    currentLevel++;
    loadLevel();
    startTimer();
}

function restartGame() {
    currentLevel = 0;
    lives = 20;
    score = 0;
    hintsUsed = 0;
    
    document.getElementById('gameOver').classList.remove('show');
    document.getElementById('gameComplete').classList.remove('show');
    
    updateLives();
    updateScore();
    
    clearInterval(timerInterval);
    initGame();
}

// Start the game
initGame();

function pauseGame() {
    clearInterval(timerInterval);
    document.getElementById('pauseModal').classList.add('show');
}

function resumeGame() {
    document.getElementById('pauseModal').classList.remove('show');
    startTimer();
}
