let humanScore = 0,
  computerScore = 0;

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

function playRound(humanChoice, computerChoice) {
  console.log(`You: ${humanChoice} AI: ${computerChoice}`);
  if (humanChoice === computerChoice) {
    console.log("Draw!");
    return;
  }

  if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    humanScore++;
    console.log(
      `You win! ${capitalize(humanChoice)} beats ${capitalize(computerChoice)}`,
    );
  } else {
    computerScore++;
    console.log(
      `You lose! ${capitalize(humanChoice)} loses to ${capitalize(computerChoice)}`,
    );
  }
}

// let computerChoice = getComputerChoice();
// let humanChoice = getHumanChoice();
// playRound(humanChoice, computerChoice);
