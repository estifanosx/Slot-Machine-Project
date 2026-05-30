// steps to build the slot machine
// 1.deposit some money
// 2.determine number of lines to bet on
// 3.collect bet amount
// 4.spin the slot machine
// 5.check if the user won or not
// 6.give the user thier winings
// 7play again

const prompt = require("prompt-sync")();
let balance = 0;
let deposit = () => {
  while (true) {
    const deposit = prompt("Enter deposit Amount : ");
    const numberdeposit = parseFloat(deposit);

    if (numberdeposit <= 0 || isNaN(numberdeposit)) {
      console.log("Invalid Deposit Amount , try again.");
    } else {
      return numberdeposit;
    }
  }
};

const getNumberofLines = () => {
  while (true) {
    const numberoflines = prompt("Enter Number of Lines to Bet on(1-3) : ");
    const changelines = parseFloat(numberoflines);

    if (numberoflines <= 0 || numberoflines >= 4) {
      console.log("Invalid Number ofLines , try again");
    } else {
      return changelines;
    }
  }
};
const numberdeposit = deposit();
const changelines = getNumberofLines();
