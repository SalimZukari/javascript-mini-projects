# JavaScript Mini Projects

Small apps in plain HTML, CSS and JavaScript, no frameworks. I started them while following Scrimba's
JavaScript course and then built on them.

**[Play them in your browser](https://salimzukari.github.io/javascript-mini-projects/)**

![HTML](https://img.shields.io/badge/HTML-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Chrome Extension](https://img.shields.io/badge/Chrome%20Extension-4285F4?style=flat-square&logo=googlechrome&logoColor=white)

## 🃏 Blackjack ([play](https://salimzukari.github.io/javascript-mini-projects/blackjack/))

A game of blackjack against a dealer. You start with $100 and every round costs $10.

- Draw cards until you stand or go over 21; aces count as 11 or 1, whichever keeps you in the game
- The dealer draws until 17 or more, then the higher hand wins
- Win and you get double your bet back, a draw returns your bet, and the game ends when you run out of chips

## 🚉 People Counter ([try it](https://salimzukari.github.io/javascript-mini-projects/people-counter/))

A counter for people passing through a station: count with one button, save the count to a list of
previous entries with the other.

## 🔗 Link Saver (Chrome extension)

A Chrome extension that saves links in its popup: type a link and save it, save the current tab with one
click, delete single links or all of them. Links are kept in `localStorage`, so they survive restarts.
The list is built with DOM elements, not `innerHTML`, so saved text can never inject HTML.

**Install it:** open `chrome://extensions`, turn on Developer mode, click **Load unpacked** and select the
`link-saver-extension` folder.

## Run locally

Open any `index.html` in a browser, or serve the folder with `python -m http.server`.
