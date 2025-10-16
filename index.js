function getComputerChoice() {
    const getRandomNumber = (max) => {return Math.floor(Math.random() * max)}
    
    let randomNumber = getRandomNumber(3)

    if (randomNumber == 0){
        return "rock"
    } else if ( randomNumber == 1){
        return "paper"
    } else if (randomNumber == 2){
        return "scissors"
    }

}

//console.log(getComputerChoice())
// computer choice functions properly
// returns choice based on random number generation between 0-2
// 0 = rock 1= paper 2 = scissors
// getComputerChoice() generates computer choice

function getHumanChoice(){
    return prompt (`Pick your poison: Rock, Paper, or Scissors.
Which will it be?`)}

//console.log(getHumanChoice)
//prompts user to input choice

var humanScore = 0
var computerScore = 0

function playRound (round) {
    let humanChoice = getHumanChoice().toLowerCase()
    let computerChoice = getComputerChoice()

    let winner = () =>
        {if (humanChoice === "paper" && computerChoice === "rock"){
         return "You"}
        if (humanChoice === "rock" && computerChoice === "scissors"){
            return "You"}
        if (humanChoice === "scissors" && computerChoice === "paper"){
            return "You"}
        if (computerChoice === "paper" && humanChoice === "rock"){
            return "Computer"}
        if (computerChoice === "rock" && humanChoice === "scissors"){
            return "Computer"}
        if (computerChoice === "scissors" && humanChoice === "paper"){
            return "Computer"}
        if (humanChoice === "paper" && computerChoice === "paper"){
            return "Draw" }
        if (humanChoice === "rock" && computerChoice === "rock"){
            return "Draw"}
        if (humanChoice === "scissors" && computerChoice === "scissors"){
            return "Draw"}}

    let assignScore = () => {
        if (winner() === "You"){
            return humanScore++}
        if (winner() === "Computer"){
            return computerScore++ }
        }
   
    assignScore()

    console.log("Round: " + round)
    console.log("Your Choice: " + humanChoice)
    console.log ("Computer's Choice: " + computerChoice)
    console.log("Round Winner: " + winner())
    console.log(`Score: 
        You: ` + humanScore + ` | Computer: ` + computerScore +`
        
        `)
}

//console.log(playRound())
//round works
//scoring is calculated properly
//logic is proper

function playGame(){
    console.log(`
                5 Round Game of Rock, Paper, Scissors

                            Best of luck!
                            `)
    
    playRound(1)
    playRound(2)
    playRound(3)
    playRound(4)
    playRound(5)

    let gameWinner = () => {
        if (humanScore > computerScore){
            return "You Win!"}
        else if (humanScore < computerScore){
            return "Computer Wins!"}
        else if (humanScore === computerScore){
            return "It's a tie!"
        }
    }

    console.log(` 
        
                    Final Results: ` + gameWinner())

    
    alert( `                        
        
                       View the Console to see if you won!

                        Mac Users: Press Cmd + Option + J 
                     Windows Users: Press  Control + Shift +J 
                     
                        * must close this box to view results*`)
                    
}

playGame()

