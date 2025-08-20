// This is a practice to make rock paper scissors game

// First Lets set the DOM!!!

let humanScore = 0;
let computerScore = 0;

const humanScore_span = document.getElementById("humanScore");
const computerScore_span = document.getElementById("computerScore");
const result = document.querySelector(".result > p");
const rock = document.getElementById("r");
const paper = document.getElementById("p");
const scissors = document.getElementById("s");
const reset = document.getElementById("reset");
const playAgain = document.getElementById("playAgain");

//the code for random function

const getComputerChoice = () => {
    const choices = ['r', 'p', 's'];
    const randomNum = Math.floor(Math.random() * 3);
    return choices[randomNum];
}

console.log(getComputerChoice());


const aToCase = (a) => {
    if (a === "r") return "Rock";
    if ( a === "p") return "Paper";
    return "Scissors";
}

const win = (humanChoice, computerChoice) => {
    humanScore++;
    console.log("win");
    humanScore_span.innerHTML = humanScore;
    result.innerHTML = `Com plays ${aToCase(computerChoice)} > You Win!!!`
    const myHuman = document.getElementById(humanChoice);
    myHuman.classList.add('green');
    setTimeout(() => myHuman.classList.remove('green'), 250);

    if (humanScore === 5) {
        endGame("You");
    }
}

const lose = (humanChoice, computerChoice) => {
    computerScore++;
    console.log("lose");
    computerScore_span.innerHTML = computerScore;
    result.innerHTML = `Com plays ${aToCase(computerChoice)} > You Lose!!!`
    const myHuman = document.getElementById(humanChoice);
    myHuman.classList.add('red');
    setTimeout(() => myHuman.classList.remove('red'), 250);

    if (computerScore === 5) {
        endGame("Computer");
    }
}

const draw = (humanChoice, computerChoice) => {
    console.log("draw");
    result.innerHTML = `> That's a draw.... <`
    const myHuman = document.getElementById(humanChoice);
    myHuman.classList.add('yellow');
    setTimeout(() => myHuman.classList.remove('yellow'), 250);
}
 
    
const play = (humanChoice) => {
    const computerChoice = getComputerChoice();
    switch (humanChoice + computerChoice) {
        case 'rs':
        case 'pr':
        case 'sp':
            win(humanChoice, computerChoice);
            break;
        case 'rp':
        case 'ps':
        case 'sr':
            lose(humanChoice, computerChoice);
            break;
        case 'rr':
        case 'pp':
        case 'ss':
            draw(humanChoice, computerChoice);
            break;
    }
}

//const click
function main() {
rock.addEventListener('click', function() {
    play("r");
})

paper.addEventListener('click', function() {
    play("p");
})

scissors.addEventListener('click', function() {
    play("s");
})
}
main();

reset.addEventListener("click", () => {
    humanScore = 0;
    computerScore = 0;
    gameOver = false;
    humanScore_span.innerHTML = humanScore;
    computerScore_span.innerHTML = computerScore;
    result.innerHTML = "You reset the game. Let's replay!!!"
    rock.disabled = false;
    paper.disabled = false;
    scissors.disabled = false;
    playAgain.style.display = "none";
})

let gameOver = false;

const endGame = (winner) => {
    gameOver = true;
    result.innerHTML = `${winner} wins the game!`;
    rock.disabled = true;
    paper.disabled = true;
    scissors.disabled = true;
    document.getElementById("playAgain").style.display = "inline-block";
    reset.style.display = "none";
}

playAgain.addEventListener("click", () => {
    humanScore = 0;
    computerScore = 0;
    humanScore_span.innerHTML = humanScore;
    computerScore_span.innerHTML = computerScore;
    result.innerHTML = "Game has been restarted. Play Again!!!"
    rock.disabled = false;
    paper.disabled = false;
    scissors.disabled = false;
    playAgain.style.display = "none";
    reset.style.display ="inline-block";
})