const buttons = document.querySelectorAll("button");
const roundInfo = document.querySelector("#round-info");
const score = document.querySelector("#score");
const roundEl = document.querySelector("#round");
const game = document.querySelector("#game");

let humanScore = 0;
let computerScore = 0;
let round = 0;

buttons.forEach((button) => {
  button.addEventListener("click", playRound);
});

function getComputerChoice() {
  let randomChoice = parseInt(Math.random() * 3);
  let choice;
  switch (randomChoice) {
    case 0:
      choice = "rock";
      break;
    case 1:
      choice = "paper";
      break;
    case 2:
      choice = "scissors";
      break;
  }

  return choice;
}

function getHumanChoice() {
  let choice = prompt("Rock/Paper/Scissors");
  return choice.toLowerCase();
}

function capitalize(str) {
  return str.at(0).toUpperCase() + str.slice(1);
}

function resetGame(e, div) {
  humanScore = 0;
  computerScore = 0;
  round = 0;
  roundInfo.textContent = "";
  roundEl.textContent = "";
  score.textContent = "";
  div.remove();
  game.classList.remove("hide");
  e.target.removeEventListener("click", resetGame);
}

function displayWinner(winner) {
  game.classList.add("hide");
  const div = document.createElement("div");
  const p = document.createElement("p");
  p.textContent =
    winner !== "Draw"
      ? `${winner} won! ${humanScore} - ${computerScore}`
      : `Draw! ${humanScore} - ${computerScore}`;
  const button = document.createElement("button");
  button.textContent = "Play Again!";
  div.appendChild(p);
  div.appendChild(button);
  document.body.appendChild(div);
  button.addEventListener("click", (e) => resetGame(e, div));
}

function checkIfGameEnded() {
  if (round === 5) {
    if (humanScore > computerScore) {
      displayWinner("Player");
    } else if (humanScore < computerScore) {
      displayWinner("Computer");
    } else {
      displayWinner("Draw");
    }
  }
  round === 5 ??
    displayWinner(humanScore > computerScore ? "Player" : "Computer");
}

function playRound(e) {
  round++;
  roundEl.textContent = `Round: ${round}`;
  const computerChoice = getComputerChoice();
  const humanChoice = e.target.textContent.toLowerCase();
  if (humanChoice === computerChoice) {
    roundInfo.textContent = `You chose ${humanChoice} and the AI chose ${computerChoice}! It's a draw!`;
    checkIfGameEnded();
    return;
  }

  if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    humanScore++;
    roundInfo.textContent = `You win the round! ${capitalize(humanChoice)} beats ${capitalize(computerChoice)}`;
  } else {
    computerScore++;
    roundInfo.textContent = `You lose the round! ${capitalize(humanChoice)} loses to ${capitalize(computerChoice)}`;
  }

  score.textContent = `You - ${humanScore} AI - ${computerScore}`;
  checkIfGameEnded();
}
