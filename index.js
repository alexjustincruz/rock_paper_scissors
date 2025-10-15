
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

console.log(getComputerChoice())

//Computer Choice Complete
