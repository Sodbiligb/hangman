const words = [
  "russia",
  "vietnam",
  "china",
  "mongolia",
  "united state of america",
  "united kingdom",
  "ukrain",
  "brazil",
  "mexico",
  "japan",
  "korea",
  "india",
];
let answer = words[Math.floor(Math.random() * words.length)];
let hits = [];
let fails = 0;

const failEl = document.getElementById("fails");
const wordEl = document.getElementById("word");
const lettersEl = document.getElementById("letters");
const imgEl = document.getElementById("hangman-img");
const gameOverDialog = document.getElementById("game-over");
const gameWinDialog = document.getElementById("game-win");
const answerEl = document.getElementById("answer");

const keyboardRows = [
  ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
  ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
  ["z", "x", "c", "v", "b", "n", "m"],
];

function showAnswer() {
  let display = "";
  for (let i = 0; i < answer.length; i++) {
    let char = answer[i];
    if (char === " " || hits.includes(char.toLowerCase())) {
      display += char;
    } else {
      display += "_ ";
    }
  }  
  wordEl.innerText = display;
}

function checkGameOver() {
  if (fails >= 7) {
    gameOverDialog.style.visibility = "visible";
    answerEl.innerText = answer;
  }
}

function checkGameWin() {
  let checked = [];
  for (let i = 0; i < answer.length; i++) {
    let char = answer[i].toLowerCase();
    if (char === " ") continue;
    if (!checked.includes(char)) {
      if (!hits.includes(char)) return;
      checked.push(char);
    }
  }
  gameWinDialog.style.visibility = "visible";
}

function handleClick(letter, button) {
  button.disabled = true;
  if (answer.toLowerCase().includes(letter)) {
    hits.push(letter);
  } else {
    fails++;
    failEl.innerText = "Fails: " + fails;
    imgEl.src = fails + ".jpg";
  }
  showAnswer();
  checkGameOver();
  checkGameWin();
}

function createKeyboard() {
  lettersEl.innerHTML = "";
  for (let row of keyboardRows) {

    let rowDiv = document.createElement("div");
    rowDiv.className = "row";

    for (let letter of row) {
      let btn = document.createElement("button");
      btn.innerText = letter;
      btn.onclick = () => handleClick(letter, btn);
      rowDiv.appendChild(btn);
    }
    
    lettersEl.appendChild(rowDiv);
  }
}

function restart() {
  location.reload();
}

showAnswer();
createKeyboard();
