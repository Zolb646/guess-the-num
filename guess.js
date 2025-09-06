const link = document.createElement("link");
link.rel = "stylesheet";
link.href = "guess.css";
document.head.appendChild(link);

const title = document.createElement("h1");
title.id = "guess-title";
title.textContent = "Guess the Number!";
document.body.appendChild(title);

const container = document.createElement("div");
container.id = "guess-container";
document.body.appendChild(container);

const input = document.createElement("input");
input.type = "text";
input.id = "guess-input";
input.placeholder = "Enter your guess...";
container.appendChild(input);

const button = document.createElement("button");
button.id = "guess-button";
button.textContent = "Submit Guess";
container.appendChild(button);

const result = document.createElement("div");
result.id = "guess-result";
container.appendChild(result);

const attempts = document.createElement("div");
attempts.id = "guess-attempts";
attempts.textContent = "Attempts: 0";
container.appendChild(attempts);

let secretNumber = Math.floor(Math.random() * 100) + 1;

function resetGame() {
  secretNumber = Math.floor(Math.random() * 100) + 1;
  result.textContent = "";
  attempts.textContent = "Attempts: 0";
  input.value = "";
  input.focus();
}

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    button.click();
  }
});

if (result.textContent.includes("Congratulations")) {
  setTimeout(resetGame, 300);
}
button.addEventListener("click", () => {
  const userGuess = parseInt(input.value, 10);
  if (isNaN(userGuess)) {
    result.textContent = "Please enter a valid number.";
  } else if (userGuess < secretNumber) {
    result.textContent = "Too low! Try again.";
  } else if (userGuess > secretNumber) {
    result.textContent = "Too high! Try again.";
  } else {
    result.textContent = "Congratulations! You guessed it right!";
    setTimeout(resetGame, 3000);
  }
  attempts.textContent = `Attempts: ${
    parseInt(attempts.textContent.split(": ")[1], 10) + 1
  }`;

  input.value = "";
  input.focus();
});
