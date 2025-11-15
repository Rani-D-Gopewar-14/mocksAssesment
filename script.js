let resultDisplay = document.getElementById('flip-result');
let tallyDisplay = document.getElementById('tally');
let headel = document.getElementById('head');

let headsCount = 0;
let tailsCount = 0;


const arr = ["heads", "tails"]; 

function flipCoin() {


    // if(headsCount >=10 ||tailsCount >=10)
    // {
    //     headel.textContent = "Game Over";
    //    headsCount = 0;
    //    tailsCount = 0;
    //  resultDisplay.textContent = "Ready to play again";
    // }
let randomIndex = Math.floor(Math.random() * arr.length);
    
let flipOutcome = arr[randomIndex]; 

if (flipOutcome === "heads") {
headsCount = headsCount+1;
resultDisplay.className = 'heads-color';

} 

else { 
     
tailsCount = tailsCount+1;
resultDisplay.className = 'tails-color';
 }

resultDisplay.textContent = `The coin landed on ${flipOutcome}!`;


 tallyDisplay.textContent = `Heads: ${headsCount} | Tails: ${tailsCount}`;
}