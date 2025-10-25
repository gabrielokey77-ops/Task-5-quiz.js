// ===============================
// JavaScript Basics Quiz (Node.js Version)
// ===============================

// Import prompt-sync for user input
const prompt = require("prompt-sync")();

// Function to start the quiz
function startQuiz() {
  console.clear();
  console.log("Welcome to the JavaScript Basics Quiz!");
  console.log("Answer the following 5 questions to test your knowledge.\n");

  // Variables
  let score = 0;
  const totalQuestions = 5;
  let incorrectAnswers = [];

  // Quiz questions and answers
  const quiz = [
    {
      question: "1. What keyword is used to declare a variable that can change its value? ",
      answer: "let"
    },
    {
      question: "2. What data type is 'true' in JavaScript? ",
      answer: "boolean"
    },
    {
      question: "3. What function is used to print messages to the console? ",
      answer: "console.log"
    },
    {
      question: "4. Which operator compares both value and type? ",
      answer: "==="
    },
    {
      question: "5. What method converts a string to lowercase in JavaScript? ",
      answer: "tolowercase"
    }
  ];

  // Loop through questions
  for (let i = 0; i < quiz.length; i++) {
    let userAnswer = prompt(quiz[i].question);
    userAnswer = userAnswer.toLowerCase().trim();

    if (userAnswer === quiz[i].answer.toLowerCase()) {
      console.log("Correct!\n");
      score++;
    } else {
      console.log(`Wrong! The correct answer is "${quiz[i].answer}".\n`);
      incorrectAnswers.push(quiz[i].question);
    }
  }

  // Results
  console.log("Quiz Complete!");
  console.log(`You scored ${score} out of ${totalQuestions}.\n`);

  if (incorrectAnswers.length > 0) {
    console.log("You missed these questions:");
    incorrectAnswers.forEach((q) => console.log("- " + q));
  } else {
    console.log("Perfect score! Well done!");
  }
}

// ===============================
// 🔁 Replay Option (do-while loop)
// ===============================

let playAgain;

do {
  startQuiz();
  playAgain = prompt("\nDo you want to retake the quiz? (yes/no): ").toLowerCase().trim();

  if (playAgain === "yes") {
    console.clear(); // clears the screen before restarting
  } else if (playAgain === "no") {
    console.log("\nThanks for playing! See you next time!");
  } else {
    console.log("Please type 'yes' or 'no'.");
  }
} while (playAgain !== "no");
