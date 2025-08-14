// This is a practice to make rock paper scissors game


function display(text) {
    const output = document.getElementById("outputgame");
    output.innerHTML += text + "<br>";
}



// First code is for computer choice

let comChoice1 = "rock";
let comChoice2 = "paper";
let comChoice3 = "scissors";



function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        return "It's a tie!";
    } else if (
        (humanChoice === 'rock' && computerChoice === 'scissors') ||
        (humanChoice === 'paper' && computerChoice === 'rock') ||
        (humanChoice === 'scissors' && computerChoice === 'paper')
    ) {
        humanScore++;
        return "You Win!";
    } else {
        computerScore++;
        return "Computer Wins!";
    }
}


//Last, it is the code for the play round


let humanScore = 0;
let computerScore = 0;

for (let i = 1; i <= 5; i++) {
    let getComputerChoice = Math.ceil(Math.random() * 3);

    let computerChoice; 

    if (getComputerChoice == 1) {
        computerChoice = comChoice1;
    } else if (getComputerChoice == 2) {
        computerChoice = comChoice2;
    } else if (getComputerChoice == 3) {
        computerChoice = comChoice3;
    }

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
            break;
        default:
            getHumanChoice = "Invalid choice!"
    }

    display(`Round ${i}`);
    display("Computer: " + computerChoice);
    display("You: " + humanChoice);
    display(getHumanChoice);

    if (getHumanChoice !== "Invalid choice!") {
        console.log(playRound(humanChoice, computerChoice));
    } else {
        console.log("Round skipped due to invalid input!");
    }

    console.log(`Socre => You: ${humanScore}, Computer: ${computerScore}`);
    console.log("-----------------");
}

