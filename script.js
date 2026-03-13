const difficultySelection = document.getElementById('difficulty-selection');
const nextButton = document.getElementById('next-btn');
const restartButton = document.getElementById('restart-btn');
const difficultyBtns = document.querySelectorAll('.difficulty-btn');

const questionContainerElement = document.getElementById('question-container');
const resultsContainerElement = document.getElementById('results-container');
const questionElement = document.getElementById('question');
const answerButtonsElement = document.getElementById('answer-buttons');
const scoreContainer = document.getElementById('score-container');
const scoreText = document.getElementById('score-text');
const finalScoreText = document.getElementById('final-score');

let filteredQuestions, currentQuestionIndex;
let score = 0;

difficultyBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const selectedDifficulty = e.target.dataset.level;
        startGame(selectedDifficulty);
    });
});

nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    setNextQuestion();
});

restartButton.addEventListener('click', () => {
    resultsContainerElement.classList.add('hide');
    difficultySelection.classList.remove('hide');
    // sakrivamo rezultat, prikazujemo natrag meni za odabir
});

function startGame(level) {
    difficultySelection.classList.add('hide');
    resultsContainerElement.classList.add('hide');
    scoreContainer.classList.remove('hide');
    
    // Filtriranje prema težini
    if (level === 'all') {
        filteredQuestions = [...questions];
    } else {
        filteredQuestions = questions.filter(q => q.difficulty === level);
    }
    
    // Miješanje i uzimanje najviše 10 pitanja po rundi za bolji flow
    filteredQuestions = filteredQuestions.sort(() => Math.random() - .5).slice(0, 10);
    
    currentQuestionIndex = 0;
    score = 0;
    updateScoreDisplay();
    questionContainerElement.classList.remove('hide');
    setNextQuestion();
}

function setNextQuestion() {
    resetState();
    showQuestion(filteredQuestions[currentQuestionIndex]);
}

function showQuestion(question) {
    questionElement.innerText = question.question;
    // Animiramo ulaz pitanja
    questionElement.style.opacity = 0;
    questionElement.style.transform = 'translateY(10px)';
    setTimeout(() => {
        questionElement.style.transition = 'all 0.4s ease';
        questionElement.style.opacity = 1;
        questionElement.style.transform = 'translateY(0)';
    }, 50);

    question.answers.forEach((answer, index) => {
        const button = document.createElement('button');
        button.innerText = answer.text;
        button.classList.add('btn');
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener('click', selectAnswer);
        
        // Kaskadna animacija gumba
        button.style.opacity = 0;
        button.style.transform = 'translateY(20px)';
        answerButtonsElement.appendChild(button);
        
        setTimeout(() => {
            button.style.transition = 'all 0.4s ease';
            button.style.opacity = 1;
            button.style.transform = 'translateY(0)';
        }, 100 + (index * 100)); // stagger effect
    });
}

function resetState() {
    nextButton.classList.add('hide');
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

function selectAnswer(e) {
    const selectedButton = e.target;
    // Sprječi višestruke klikove
    if(selectedButton.disabled) return;
    
    const correct = selectedButton.dataset.correct;
    
    if (correct) {
        score++;
        updateScoreDisplay();
    }
    
    setStatusClass(selectedButton, correct);
    
    Array.from(answerButtonsElement.children).forEach(button => {
        setStatusClass(button, button.dataset.correct);
        button.disabled = true; // Onemogući klikanje ostalih
    });
    
    if (filteredQuestions.length > currentQuestionIndex + 1) {
        nextButton.classList.remove('hide');
    } else {
        setTimeout(showResults, 1500); // Pričekaj da korisnik vidi što je točno prije prikaza rezultata
    }
}

function setStatusClass(element, correct) {
    if (correct) {
        element.classList.add('correct');
    } else {
        element.classList.add('wrong');
    }
}

function updateScoreDisplay() {
    scoreText.innerText = `Bodovi: ${score}`;
}

function showResults() {
    questionContainerElement.classList.add('hide');
    nextButton.classList.add('hide');
    scoreContainer.classList.add('hide');
    
    resultsContainerElement.classList.remove('hide');
    finalScoreText.innerText = `Vaš rezultat: ${score}/${filteredQuestions.length}`;
}
