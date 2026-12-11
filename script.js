let scissors = document.querySelector("#scissors");
let paper = document.querySelector("#paper");
let rock = document.querySelector("#rock");
let playerhand = document.querySelector("#player-hand");
let computerhand = document.querySelector("#computer-hand");
let result = document.querySelector(".result"); 
let playerScore = document.querySelector("#player-score");
let computerScore = document.querySelector("#computer-score");
let computerChoice = "";


let hello  =  scissors.addEventListener("click", function() {
    console.log("scissors");
    playerhand.textContent = "✌️";
    play("scissors");
}); 
paper.addEventListener("click", function() {
    playerhand.textContent = "✋";
    play("paper");
});
rock.addEventListener("click", function() {
    playerhand.textContent = "✊";
    play("rock");
});     
function play(playerChoice) {
    let choices = ["rock", "paper", "scissors"];
         computerChoice = choices[Math.floor(Math.random() * 3)];
        if (computerChoice === "rock") computerhand.textContent = "✊";
    if (computerChoice === "paper") computerhand.textContent = "✋";
    if (computerChoice === "scissors") computerhand.textContent = "✌️"; 
score(playerChoice, computerChoice);
}            

function score(playerChoice, computerChoice)  {
    if(computerChoice === "rock" && playerChoice === "scissors") {
        result.textContent = "You lose!";
        computerScore.textContent++;}
    else if(computerChoice === "scissors" && playerChoice === "paper") {
        result.textContent = "You lose!";
        computerScore.textContent++;}
    else if(computerChoice === "paper" && playerChoice === "rock") {
        result.textContent = "You lose!";
        computerScore.textContent++;}
    else if(playerChoice === "rock" && computerChoice === "scissors") {
        result.textContent = "You win!";
        playerScore.textContent++;
    }
    else if(playerChoice === "scissors" && computerChoice === "paper") {
        result.textContent = "You win!";
        playerScore.textContent++;
    }
    else if(playerChoice === "paper" && computerChoice === "rock") {
        result.textContent = "You win!";
        playerScore.textContent++;
    }
} 
score(playerChoice, computerChoice);
function animateHands() {
    playerhand.classList.remove("move-player");
    computerhand.classList.remove("move-computer");

    // Force animation to restart
    void playerhand.offsetWidth;
    void computerhand.offsetWidth;

    playerhand.classList.add("move-player");
    computerhand.classList.add("move-computer");
}
rock.addEventListener("click", function() {
    playerhand.textContent = "✊";
    animateHands();
    play("rock");
});
paper.addEventListener("click", function() {
    playerhand.textContent = "✋";
    animateHands();
    play("paper");
});
scissors.addEventListener("click", function() {
    playerhand.textContent = "✌️";
    animateHands();
    play("scissors");
});
