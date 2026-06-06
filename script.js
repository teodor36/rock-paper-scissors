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

// function playGame() {
//   let humanScore = 0,
//     computerScore = 0;

//   function playRound(humanChoice, computerChoice) {
//     console.log(`You: ${humanChoice} AI: ${computerChoice}`);
//     if (humanChoice === computerChoice) {
//       console.log("Draw!");
//       return;
//     }

//     if (
//       (humanChoice === "rock" && computerChoice === "scissors") ||
//       (humanChoice === "paper" && computerChoice === "rock") ||
//       (humanChoice === "scissors" && computerChoice === "paper")
//     ) {
//       humanScore++;
//       console.log(
//         `You win the round! ${capitalize(humanChoice)} beats ${capitalize(computerChoice)}`,
//       );
//     } else {
//       computerScore++;
//       console.log(
//         `You lose the round! ${capitalize(humanChoice)} loses to ${capitalize(computerChoice)}`,
//       );
//     }
//   }

//   for (let i = 0; i < 5; i++) {
//     let computerChoice = getComputerChoice();
//     let humanChoice = getHumanChoice();
//     console.log(`Round: ${i + 1}`);
//     playRound(humanChoice, computerChoice);
//   }
//   if (humanScore > computerScore) {
//     console.log(`You won the game ${humanScore}-${computerScore}`);
//   } else if (humanScore < computerScore) {
//     console.log(`You lost the game ${humanScore}-${computerScore}`);
//   } else {
//     console.log(`The game ended in a draw ${humanScore}-${computerScore}`);
//   }
// }

// playGame();
