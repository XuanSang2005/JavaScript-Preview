let score = JSON.parse(localStorage.getItem('score'))
if (score === null){
    score = {
        wins: 0,
        loses: 0,
        ties: 0
    };
}    
    
updateScoreElement();
let result = '';
let personMove ='';
let computerMove = '';


function updateScoreElement(){
    document.querySelector('.js-score')
        .innerHTML = `Wins: ${score.wins}, Loses: ${score.loses}, Tie: ${score.ties}`;                     
}


function pickComputerMove(){
    const randomNumber = Math.random();
    if (randomNumber >= 0 && randomNumber < 1/3){
        computerMove = 'rock';
    }
    else if (randomNumber > 1/3 && randomNumber < 2/3){
        computerMove = 'paper';
    }
    else{
        computerMove = 'scissors';
    } 

    return computerMove;
}

function compare(playerChoice,computerMove){
    personMove = playerChoice;
    if (playerChoice == 'rock'){
        if (computerMove == 'paper') result = 'You lose.';
        if (computerMove == 'rock') result = 'Tie.';
        if (computerMove == 'scissors') result = 'You win.';
    }
    if (playerChoice == 'paper'){
        if (computerMove == 'paper') result = 'Tie.';
        if (computerMove == 'rock') result = 'You win.';
        if (computerMove == 'scissors') result = 'You lose.';
    }
    if (playerChoice == 'scissors'){
        if (computerMove == 'paper') result = 'You win.';
        if (computerMove == 'rock') result = 'You lose.';
        if (computerMove == 'scissors') result = 'Tie.';
    }
    if (result == 'You win.'){
        score.wins += 1;
    }
    else if (result == 'You lose.'){
        score.loses +=1;
    }
    else{
        score.ties +=1;
    }

    localStorage.setItem('score', JSON.stringify(score));

    document.querySelector('.js-score')
        .innerHTML = `Wins: ${score.wins}, Loses: ${score.loses}, Tie: ${score.ties}`;     

    updateScoreElement();
    updateMove();
    updateResult();
}

let isAutoPlaying = false;
let intervalID;

document.querySelector('.js-auto-play-button').addEventListener('click', ()=>{
    const buttonElement = document.querySelector('.js-auto-play-button');
    if (buttonElement.innerHTML === 'Auto Play'){
        buttonElement.innerHTML = 'Stop Playing';
    }
    else if (buttonElement.innerHTML === 'Stop Playing'){
        buttonElement.innerHTML = 'Auto Play';
    }
    autoPlay();
});

document.querySelector('.js-auto-play-button').addEventListener('keydown',(event)=>{
    if (event.key === 'a') {
        autoPlay();

        const buttonElement = document.querySelector('.js-auto-play-button');
        buttonElement.innerHTML = isAutoPlaying ? 'Stop Playing' : 'Auto Play';
    }
});

function autoPlay(){
    if (!isAutoPlaying){
        intervalID = setInterval(() => {
            personMove   = pickComputerMove();  
            computerMove = pickComputerMove();
            compare(personMove, computerMove);
        }, 500);
        isAutoPlaying = true;
    }
    else{
        clearInterval(intervalID);
        isAutoPlaying = false;
    }
    

}
document.body.addEventListener('keydown', (event) => {
    computerMove = pickComputerMove();
    if (event.key === 'r'){
        compare('rock', computerMove);
    }
    else if (event.key === 'p'){
        compare('paper' , computerMove);
    }
    else if (event.key === 's'){
        compare('scissors', computerMove);
    }
});


function updateMove(){
    document.querySelector('.js-move').innerHTML = `You
<img src="rock_paper_scissors/${personMove}-emoji.png">
<img src="rock_paper_scissors/${computerMove}-emoji.png">
Computer`;
}
function updateResult(){
    document.querySelector('.js-result').innerHTML = `${result}`;
}