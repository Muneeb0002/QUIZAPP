const questions = [
    {
        q: "Capital of Pakistan?",
        options: ['Lahore', 'Karachi', 'Islamabad', 'Quetta'],
        answer: 2,
    },
    {
        q: "2 + 2 = 4 ?",
        options: ['3', '4', '22', '24'],
        answer: 1,
    },
    {
        q: "JS keyword for constant?",
        options: ["const", "let", "var", "static"],
        answer: 0,
    },
    {
        q: "Who is the founder of Microsoft?",
        options: ["Steve Jobs", "Bill Gates", "Mark Zuckerberg", "Elon Musk"],
        answer: 1
    },
    {
        q: "Which tag is used in HTML for the largest heading?",
        options: ["h6", "h2", "h1", "head"],
        answer: 2
    },
]

let current = 0;
let score = 0;


const startBtn = document.getElementById('startBtn');
const quizArea = document.getElementById('quizArea');
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const nextBtn = document.getElementById('nextBtn');
const statusEl = document.getElementById('status');


startBtn.addEventListener('click', () => {
    startBtn.style.display = 'none';
    quizArea.style.display = 'block';
    showQuestion();
});

function showQuestion() {
    let q = questions[current];
    questionEl.innerText = q.q;

    optionsEl.innerHTML = "";
    q.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.innerHTML = opt;
        btn.onclick = () => checkAnswer(i);
        optionsEl.appendChild(btn);
        optionsEl.appendChild(document.createElement('br'))
    })


    statusEl.innerText = "";
    nextBtn.disabled = true;
}

function checkAnswer(i) {
    if (i === questions[current].answer) {
        score++;
        statusEl.innerText = "Correct!";
    } else {
        statusEl.innerText = "Wrong!";
    }
    nextBtn.disabled = false;

}

nextBtn.addEventListener('click', () => {
    current++;
    if (current < questions.length) {
        showQuestion();
    } else {
        questionEl.textContent = "Quiz Finished!";
        optionsEl.innerHTML = "";
        nextBtn.style.display = "none";
        statusEl.textContent = `Your Score: ${score} / ${questions.length}`;
    }
});