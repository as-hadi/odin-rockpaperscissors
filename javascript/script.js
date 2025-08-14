// This is a practice to make rock paper scissors game
// First code is for computer choice

let comChoice1 = "rock";
let comChoice2 = "paper";
let comChoice3 = "scissors";

let getComputerChoice = Math.ceil(Math.random() * 3);

let computerChoice;

if (getComputerChoice == 1) {
    computerChoice = comChoice1;
} else if (getComputerChoice == 2) {
    computerChoice = comChoice2;
} else if (getComputerChoice == 3) {
    computerChoice = comChoice3;
}

console.log(getComputerChoice)
console.log(computerChoice);


// Then, this is code for human choice

let getHumanChoice;
let humanChoice = prompt("Input your choice, Please!").toLocaleLowerCase();
switch(humanChoice) {
    case "rock":
        getHumanChoice = "You choose Rock";
        break;
    case "paper":
        getHumanChoice = "You choose Paper";
        break;
    case "scissors":
        getHumanChoice = "You choose Scissors";
}

console.log(humanChoice);
console.log(getHumanChoice);


// Now i will write the players variable


let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        return "It's a tie!";
    } else if (
        (humanChoice === 'rock' && computerChoice === 'scissors') ||
        (humanChoice === 'paper' && computerChoice === 'rock') ||
        (humanChoice === 'scissors' && computerChoice === 'paper')
    ) {
        return "You Win!";
    } else {
        return "Computer Wins!";
    }
}

console.log(playRound(humanChoice, computerChoice));

//Last, it is the code for the play round

function playGame() {
    
}

