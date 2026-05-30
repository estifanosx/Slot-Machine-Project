// steps to build the slot machine
// 1.deposit some money
// 2.determine number of lines to bet on
// 3.collect bet amount
// 4.spin the slot machine
// 5.check if the user won or not
// 6.give the user their winnings
// 7.play again

const prompt = require("prompt-sync")();

const deposit = () => {
  while (true) {
    const depositAmount = prompt("Enter deposit amount: ");
    const numberDeposit = parseFloat(depositAmount);

    if (isNaN(numberDeposit) || numberDeposit <= 0) {
      console.log("Invalid deposit amount, try again.");
    } else {
      return numberDeposit;
    }
  }
};

const getNumberOfLines = () => {
  while (true) {
    const lines = prompt("Enter number of lines to bet on (1-3): ");
    const numberOfLines = parseFloat(lines);

    if (isNaN(numberOfLines) || numberOfLines <= 0 || numberOfLines > 3) {
      console.log("Invalid number of lines, try again.");
    } else {
      return numberOfLines;
    }
  }
};

const collectBet = (balance) => {
  while (true) {
    const betAmount = prompt("Enter bet amount per line : ");
    const numberBetAmount = parseFloat(betAmount);

    if (
      isNaN(numberBetAmount) ||
      numberBetAmount <= 0 ||
      numberBetAmount > balance / numberOfLines
    ) {
      console.log("Invalid bet amount, try again.");
    } else {
      return numberBetAmount;
    }
  }
};

let balance = deposit();
const numberOfLines = getNumberOfLines();
const betAmount = collectBet(balance);
