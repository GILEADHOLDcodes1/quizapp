const questions = [
  {
    question: "Which keyboard is used to declare a variable in Javascript that can't be reassigned?",
    options: [
      "const",
      "let",
      "var",
      "static"
    ],
    answer: 0
  },

  {
    question:
      "What is the purpose of the typeof operator in Javascript",
    options: [
        "To check if a variable is defined",
        "To determine the data type of a variable", 
        "To convert a variable to a string", 
        "To compare two variables for equality"
    ],
    answer: 1
  },

  {
    question:
      "What does 'hoisting' refer to in Javascript?",
    options: [
      "The process of moving variable declarations to the top of their containing scope during compilation",
      "A method for optimizing Javascript code perfomance",
      "The ability of functions to access variables from their outer scope",
      "A method for creating reusable code components"
    ],
    answer: 0
  },

  {
    question:
      "Which of the following is NOT a Javascript primitive data type?",
    options: [
      "String",
      "Null",
      "Number",
      "object"
    ],
    answer: 3
  },

  {
    question: "Which operator is used to assign a value to a variable",
    options: [
      "==",
      '=',
      "===",
      "=>"
    ],
    answer: 1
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