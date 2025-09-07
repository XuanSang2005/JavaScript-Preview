let score = JSON.parse(localStorage.getItem('score'))
if (score === null){
    score = {
        wins: 0,
        loses: 0,
        ties: 0
    };
}    
    
updateScoreElement();
let computerMove = '';
let result = '';
let personMove ='';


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

function compare(personMove,computerMove){
    if (personMove == 'rock'){
        if (computerMove == 'paper') result = 'You lose.';
        if (computerMove == 'rock') result = 'Tie.';
        if (computerMove == 'scissors') result = 'You win.';
    }
    if (personMove == 'paper'){
        if (computerMove == 'paper') result = 'Tie.';
        if (computerMove == 'rock') result = 'You win.';
        if (computerMove == 'scissors') result = 'You lose.';
    }
    if (personMove == 'scissors'){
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

function updateMove(){
    document.querySelector('.js-move').innerHTML = `You
<img src="rock_paper_scissors/${personMove}-emoji.png">
<img src="rock_paper_scissors/${computerMove}-emoji.png">
Computer`;
}
function updateResult(){
    document.querySelector('.js-result').innerHTML = `${result}`;
}