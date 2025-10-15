
function getRandomNumber(){
    return Math.floor(Math.random()*3)
}

let randomNumber = getRandomNumber()

console.log(randomNumber)

function getComputerChoice(){
    if (randomNumber == 0){
        return "Rock"
    } else if (randomNumber == 1){
        return "Paper"
    } else if (randomNumber == 2){
        return "Siccors"
    }
}

let computerChoice = getComputerChoice()

console.log(computerChoice)

//Computer Choice Complete

function getHumanChoice(){
    return prompt(`Pick your poison: Rock, Paper, or Siccors
Which will it be?`
    )
}       

let humanChoice = getHumanChoice()

console.log(humanChoice)