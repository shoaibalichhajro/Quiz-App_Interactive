const quizData = [
    {
        question: "Which language runs in the browser?",
        options: ["Java", "C", "Python", "JavaScript"],
        answer: "JavaScript"
    },
    {
        question: "What does CSS stand for?",
        options: ["Central Style Sheets", "Cascading Style Sheets", "Cascading Simple Sheets", "Creative Style System"],
        answer: "Cascading Style Sheets"
    },
    {
        question: "Which HTML tag is used to define an unordered list?",
        options: ["<ul>", "<ol>", "<li>", "<list>"],
        answer: "<ul>"
    },
    {
        question: "Inside which HTML element do we put the JavaScript?",
        options: ["<js>", "<scripting>", "<script>", "<javascript>"],
        answer: "<script>"
    },
    {
        question: "What is the correct way to write a JavaScript array?",
        options: ["let arr = {}", "let arr = []", "let arr = ()", "let arr = <>"],
        answer: "let arr = []"
    }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const prevBtn = document.getElementById("prev-btn");
const resultBox = document.getElementById("result-box");
const scoreEl = document.getElementById("score");

function loadQuestion() {
    const currentData = quizData[currentQuestion];
    questionEl.innerHTML = `${currentQuestion + 1}. ${currentData.question}`;
    optionsEl.innerHTML = "";

    currentData.options.forEach(option => {
        const button = document.createElement("button");
        button.innerText = option;
        button.className = "option-btn";
        button.onclick = () => selectAnswer(option);
        optionsEl.appendChild(button);
    });

    // Hide/Show navigation buttons
    prevBtn.style.display = currentQuestion === 0 ? "none" : "inline-block";
    nextBtn.style.display = currentQuestion === quizData.length - 1 ? "none" : "inline-block";
}

function selectAnswer(option) {
    if(option === quizData[currentQuestion].answer) {
        score++;
    }
    if(currentQuestion < quizData.length - 1){
        currentQuestion++;
        loadQuestion();
    } else {
        showResult();
    }
}

nextBtn.addEventListener("click", () => {
    if(currentQuestion < quizData.length - 1){
        currentQuestion++;
        loadQuestion();
    }
});

prevBtn.addEventListener("click", () => {
    if(currentQuestion > 0){
        currentQuestion--;
        loadQuestion();
    }
});

function showResult() {
    document.querySelector(".quiz-box").classList.add("hidden");
    resultBox.classList.remove("hidden");
    scoreEl.innerText = `${score} / ${quizData.length}`;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    resultBox.classList.add("hidden");
    document.querySelector(".quiz-box").classList.remove("hidden");
    loadQuestion();
}

// Initial load
loadQuestion();