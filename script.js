const questions = [
  {
    category: "Science: Computers",
    type: "multiple",
    difficulty: "easy",
    question: "What does CPU stand for?",
    correct_answer: "Central Processing Unit",
    incorrect_answers: [
      "Central Process Unit",
      "Computer Personal Unit",
      "Central Processor Unit",
    ],
  },
  {
    category: "Science: Computers",
    type: "multiple",
    difficulty: "easy",
    question:
      "In the programming language Java, which of these keywords would you put on a variable to make sure it doesn&#039;t get modified?",
    correct_answer: "Final",
    incorrect_answers: ["Static", "Private", "Public"],
  },
  {
    category: "Science: Computers",
    type: "boolean",
    difficulty: "easy",
    question: "The logo for Snapchat is a Bell.",
    correct_answer: "False",
    incorrect_answers: ["True"],
  },
  {
    category: "Science: Computers",
    type: "boolean",
    difficulty: "easy",
    question:
      "Pointers were not used in the original C programming language; they were added later on in C++.",
    correct_answer: "False",
    incorrect_answers: ["True"],
  },
  {
    category: "Science: Computers",
    type: "multiple",
    difficulty: "easy",
    question:
      "What is the most preferred image format used for logos in the Wikimedia database?",
    correct_answer: ".svg",
    incorrect_answers: [".png", ".jpeg", ".gif"],
  },
  {
    category: "Science: Computers",
    type: "multiple",
    difficulty: "easy",
    question: "In web design, what does CSS stand for?",
    correct_answer: "Cascading Style Sheet",
    incorrect_answers: [
      "Counter Strike: Source",
      "Corrective Style Sheet",
      "Computer Style Sheet",
    ],
  },
  {
    category: "Science: Computers",
    type: "multiple",
    difficulty: "easy",
    question:
      "What is the code name for the mobile operating system Android 7.0?",
    correct_answer: "Nougat",
    incorrect_answers: [
      "Ice Cream Sandwich",
      "Jelly Bean",
      "Marshmallow",
    ],
  },
  {
    category: "Science: Computers",
    type: "multiple",
    difficulty: "easy",
    question: "On Twitter, what is the character limit for a Tweet?",
    correct_answer: "140",
    incorrect_answers: ["120", "160", "100"],
  },
  {
    category: "Science: Computers",
    type: "boolean",
    difficulty: "easy",
    question: "Linux was first created as an alternative to Windows XP.",
    correct_answer: "False",
    incorrect_answers: ["True"],
  },
  {
    category: "Science: Computers",
    type: "multiple",
    difficulty: "easy",
    question:
      "Which programming language shares its name with an island in Indonesia?",
    correct_answer: "Java",
    incorrect_answers: ["Python", "C", "Jakarta"],
  },
];
let questionNumber = 0
let score = 0
function coloreBottone() {//creata la funzione per colorare i bottoni al click
  document.getElementById("btn1").classList.remove("clicked");
  document.getElementById("btn2").classList.remove("clicked");
  document.getElementById("btn3").classList.remove("clicked");
  document.getElementById("btn4").classList.remove("clicked");
}

function displayQuestion(i) {
  let question = questions[i].question;
  let answers = [...questions[i].incorrect_answers, questions[i].correct_answer];
  answers = answers.sort(() => Math.random() - 0.5);//mescola le domande
  coloreBottone();

  document.getElementById('question').innerText = question;
  //si aggiunge il footer in fondo alla pagaina che tiene conto del nr delle domande
  document.getElementById('counterFooter').innerText =
    "Question " + (i + 1) + " / " + questions.length;

  const risposta1 = document.getElementById('btn1');
  risposta1.innerText = answers[0];
  const risposta2 = document.getElementById('btn2');
  risposta2.innerText = answers[1];
  const risposta3 = document.getElementById('btn3');
  risposta3.innerText = answers[2];
  const risposta4 = document.getElementById('btn4');
  risposta4.innerText = answers[3];

  risposta1.onclick = function () {
    risposta1.classList.add("clicked");
    setTimeout(() => { rispostaClick(answers[0]); }, 800);//in questo modo si vede il bottone colorato, prima di passare alla domanda successiva 
  };
  risposta2.onclick = function () {
    risposta2.classList.add("clicked");
    setTimeout(() => { rispostaClick(answers[0]); }, 800);
  };
  risposta3.onclick = function () {
    risposta3.classList.add("clicked");
    setTimeout(() => { rispostaClick(answers[0]); }, 800);
  };
  risposta4.onclick = function () {
    risposta4.classList.add("clicked");
    setTimeout(() => { rispostaClick(answers[0]); }, 800);
  }
  //nasconde i bottone che prima avaveno valore undefined
  if (questions[i].type === "boolean") {
    document.getElementById('btn3').style.display = "none";
    document.getElementById('btn4').style.display = "none";
  } else {
    document.getElementById('btn3').style.display = "block";
    document.getElementById('btn4').style.display = "block";
  }
}

displayQuestion(questionNumber)

function rispostaClick(testoRisposta) {
  if (testoRisposta === questions[questionNumber].correct_answer) {
    score++

  }
  questionNumber++;
  if (questionNumber >= questions.length) {
    document.getElementById('result').innerText =
      'Quiz finito! Punteggio: ' + score + '/' + questions.length;
    document.getElementById('question').style.display = "none";
    document.getElementById('answers').style.display = "none";
    document.getElementById('answers2').style.display = "none";
    document.getElementById('counterFooter').style.display = "none";
  } else {
    displayQuestion(questionNumber)
  }
}
