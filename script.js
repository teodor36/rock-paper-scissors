console.log("Hello!");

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
