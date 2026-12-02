const BET = 10;

let hasBlackJack = false;
let isAlive = false;
let message = "";
let messageEl = document.getElementById("message-el");
let sumEl = document.getElementById("sum-el");
let cardsEl = document.getElementById("cards-el");
let dealerEl = document.getElementById("dealer-el");
let cards = [];
let sum = 0;
let dealerCards = [];
let dealerSum = 0;

let player = {
    name: "Salim",
    chips: 100
}

let playerEl = document.getElementById("player-el")
renderChips();

function renderChips() {
    playerEl.textContent = player.name + ": $" + player.chips;
}

function getRandomCard() {
    let random = Math.floor(Math.random() * 13) + 1;
    if (random >= 11 && random <= 13) {
        return 10;
    }
    else if (random === 1) {
        return 11;
    }
    else {
        return random;
    }
}

// An ace counts as 11 until the hand goes over 21, then it counts as 1
function adjustAceValues(hand, total) {
    while (total > 21 && hand.includes(11)) {
        hand[hand.indexOf(11)] = 1;
        total -= 10;
    }
    return total;
}

function startGame() {
    if (isAlive) {
        return; // finish the current round first
    }
    if (player.chips < BET) {
        messageEl.textContent = "You're out of chips! Reload the page to start over.";
        return;
    }
    player.chips -= BET;
    renderChips();

    cards = [getRandomCard(), getRandomCard()];
    sum = adjustAceValues(cards, cards[0] + cards[1]);
    dealerCards = [getRandomCard()];
    dealerSum = dealerCards[0];
    hasBlackJack = false;
    isAlive = true;
    renderGame();
}

function renderGame() {
    cardsEl.textContent = "Cards: " + cards.join(" ");
    sumEl.textContent = "Sum: " + sum;
    dealerEl.textContent = "Dealer: " + dealerCards.join(" ") + " (" + dealerSum + ")";
    if (sum <= 20) {
        message = "Do you want to draw a new card or stand?";
    } else if (sum === 21) {
        message = "You've got Blackjack!";
        hasBlackJack = true;
        stand();
        return;
    } else {
        message = "Bust! You lost $" + BET + ".";
        isAlive = false;
    }
    messageEl.textContent = message;
}

function newCard() {
    if (isAlive && !hasBlackJack) {
        let card = getRandomCard();
        cards.push(card);
        sum = adjustAceValues(cards, sum + card);
        renderGame();
    }
}

// The dealer draws until 17 or more, then the higher hand wins
function stand() {
    if (!isAlive) {
        return;
    }
    while (dealerSum < 17) {
        let card = getRandomCard();
        dealerCards.push(card);
        dealerSum = adjustAceValues(dealerCards, dealerSum + card);
    }
    dealerEl.textContent = "Dealer: " + dealerCards.join(" ") + " (" + dealerSum + ")";

    if (dealerSum > 21 || sum > dealerSum) {
        player.chips += BET * 2;
        message = "You win $" + BET + "!";
    } else if (sum === dealerSum) {
        player.chips += BET;
        message = "Push, you get your $" + BET + " back.";
    } else {
        message = "The dealer wins this round.";
    }
    isAlive = false;
    renderChips();
    messageEl.textContent = message + " Press START GAME to play again.";
}
