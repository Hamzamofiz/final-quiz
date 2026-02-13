window.currentQuestion = 0;
window.score = 0;

window.questions = [
  {
    question: ". Duniya ka sab se bara samandar konsa hai?",
    a: "Atlantic Ocean",
    b: "Indian Ocean",
    c: "Arctic Ocean",
    d: "Pacific Ocean",
    correct: "d"
  },
  {
    question: ".Pakistan ki qaumi zuban kya hai?",
    a: "sindhi",
    b: "urdu",
    c: "punjabi",
    d: "English",
    correct: "b"
  },
  {
    question: ".Ek saal mein kitne din hote hain?",
    a: "365",
    b: "366",
    c: "364",
    d: "367",
    correct: "a"
  },
  {
    question: ". Suraj kis taraf se nikalta hai?",
    a: "North",
    b: "West",
    c: "East",
    d: "South",
    correct: "c"
  },
  {
    question: ". Computer ka \"brain\" kise kehte hain?",
    a: "cpu",
    b: "hard disk",
    c: "motherboard",
    d: "ram",
    correct: "d"
  },
  {
    question: ".  Pakistan ka capital kya hai?",
    a: "karachi",
    b: "islamabad",
    c: "lahore",
    d: "peshawar",
    correct: "b"
  },
  {
    question: ". Ek triangle mein kitne sides hote hain?",
    a: "5",
    b: "4",
    c: "3",
    d: "6",
    correct: "c"
  },
  {
    question: ".  Mount Everest kis mulk mein hai?",
    a: "pakistan",
    b: "india",
    c: "china",
    d: "nepal",
    correct: "d"
  }
];

function loadQuestion() {
  document.getElementById("question").innerText =
    window.questions[window.currentQuestion].question;

  document.getElementById("btnA").innerText =
    window.questions[window.currentQuestion].a;

  document.getElementById("btnB").innerText =
    window.questions[window.currentQuestion].b;

  document.getElementById("btnC").innerText =
    window.questions[window.currentQuestion].c;

  document.getElementById("btnD").innerText =
    window.questions[window.currentQuestion].d;

  document.getElementById("result").innerText = "";
}

function showFinalResult() {
  const finalScore = window.score;
  const total = window.questions.length;

  document.body.innerHTML =
    "<h2>Quiz Finished!</h2>" +
    "<h3>Your Score: " + finalScore + "/" + total + "</h3>" +
    "<p id='saveStatus'>Saving score...</p>";

  if (typeof window.saveQuizResult === "function") {
    window.saveQuizResult(finalScore, total)
      .then(function () {
        const saveStatus = document.getElementById("saveStatus");
        if (saveStatus) {
          saveStatus.textContent = "Score saved to Firebase.";
        }
      })
      .catch(function () {
        const saveStatus = document.getElementById("saveStatus");
        if (saveStatus) {
          saveStatus.textContent = "Score save failed.";
        }
      });
  }
}

function checkAnswer(answer) {
  if (answer === window.questions[window.currentQuestion].correct) {
    window.score++;
    document.getElementById("result").innerText = "Correct!";
  } else {
    document.getElementById("result").innerText = "Wrong!";
  }

  window.currentQuestion++;

  if (window.currentQuestion < window.questions.length) {
    setTimeout(loadQuestion, 1000);
  } else {
    showFinalResult();
  }
}

window.checkAnswer = checkAnswer;

window.startQuiz = function () {
  window.currentQuestion = 0;
  window.score = 0;
  loadQuestion();
};

if (window.AUTO_START_QUIZ) {
  window.startQuiz();
}
