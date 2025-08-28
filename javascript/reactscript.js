const questions = [
  {
    question: "What is ReactJS primarily used for?",
    options: [
      "Building Backend APIs",
      "Database management",
      "Building user interfaces",
      "Server-side rendering only"
    ],
    answer: 2
  },

  {
    question:
      "What does JSX stand for?",
    options: ["JavaScript XML", "JavaScript XHR", "JSON XML", "Java Syntax Extension"],
    answer: 0
  },

  {
    question:
      "Which of the folowing is a core concept for passing data from a parent component to a child component in React?",
    options: [
      "State",
      "Refs",
      "Props",
      "Hooks"
    ],
    answer:  2
  },

  {
    question:
      "Which React Hook is used to add state to functional components",
    options: [
      "useEffect",
      "useContext",
      "useState",
      "useReducer"
    ],
    answer: 2
  },

  {
    question: "What is the correct syntax to pass props in React?",
    options: [
      "<Component props='value' />",
      '<Component prop:value />',
      "<Component prop='value' />",
      "<Component {prop=value} />"
    ],
    answer: 2
  }
];

let currentQuestionIndex = 0;
let score = 0;
const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextButton = document.getElementById("nextButton");
const scoreElement = document.getElementById("result");


function loadQuestion() {
  const currentQuestion = questions[currentQuestionIndex];
  questionElement.innerText = currentQuestion.question;
  optionsElement.innerHTML = "";
    
  currentQuestion.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.innerText = option;
    button.classList.add("option");
    button.addEventListener("click", () => selectAnswer(index));
    optionsElement.appendChild(button);
  });

  nextButton.style.display = "none";
}

function selectAnswer(selectedIndex) {
  const currentQuestion = questions[currentQuestionIndex];
  const options = document.querySelectorAll(".option");
  if (selectedIndex === currentQuestion.answer) {
    options[selectedIndex].classList.add("correct");
    score++;
  } else {
    options[selectedIndex].classList.add("wrong");
    options[currentQuestion.answer].classList.add("correct");
  }
  disableOptions();
}

function disableOptions() {
  const options = document.querySelectorAll(".option");
  options.forEach((option) => (option.disabled = true));
  nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  document.getElementById("quiz").classList.add("result");
  scoreElement.classList.remove("result");
  scoreElement.innerHTML =  `
    <h2>Result</h2>
    <p id="score">Your score: ${score}</p>
    <button onclick="quizReload()">Restart Quiz</button>
  `;
}

function quizReload () {
  currentQuestionIndex = 0;
  score = 0;
  scoreElement.classList.add("result");
  document.getElementById("quiz").classList.remove("result");
  loadQuestion();
}

loadQuestion();