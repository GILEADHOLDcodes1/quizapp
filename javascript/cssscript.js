const questions = [
  {
    question: "What is full meaning of CSS?",
    options: [
      "Creative Style Sheets",
      "Colorful Style Sheets",
      "Cascading Style Sheets",
      "Computer Style Sheets"
    ],
    answer: 2
  },

  {
    question:
      "Which HTML tag is used to define an internal style sheet?",
    options: ["<style>", "<link>", "<script>", "<css>"],
    answer: 0
  },

  {
    question:
      "Which property is used to change the background color of an element?",
    options: [
      "color",
      "background color",
      "bgcolor",
      "palette"
    ],
    answer:  1
  },

  {
    question:
      "How can you select an element with the ID 'header' in CSS?",
    options: [
      ".header",
      "#header",
      "element#header",
      "header"
    ],
    answer: 1
  },

  {
    question: "Which CSS property controls the text size?",
    options: [
      "text-size",
      'font-size',
      "text-style",
      "font-style"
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