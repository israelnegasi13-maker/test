const tg = window.Telegram?.WebApp;
if (tg) tg.expand();

const boardEl = document.getElementById("board");
const coinsEl = document.getElementById("coins");
const messageEl = document.getElementById("message");

let cells = [];
let coins = Number(localStorage.getItem("coins")) || 1000;

coinsEl.innerText = coins;

function generateNumbers() {
  const nums = [];
  while (nums.length < 25) {
    const n = Math.floor(Math.random() * 75) + 1;
    if (!nums.includes(n)) nums.push(n);
  }
  return nums;
}

function createBoard() {
  boardEl.innerHTML = "";
  cells = [];

  generateNumbers().forEach(num => {
    const cell = document.createElement("div");
    cell.className = "cell";
    cell.innerText = num;

    cell.onclick = () => {
      cell.classList.toggle("marked");
      checkBingo();
    };

    boardEl.appendChild(cell);
    cells.push(cell);
  });
}

function checkBingo() {
  const lines = [
    [0,1,2,3,4],
    [5,6,7,8,9],
    [10,11,12,13,14],
    [15,16,17,18,19],
    [20,21,22,23,24],
    [0,5,10,15,20],
    [1,6,11,16,21],
    [2,7,12,17,22],
    [3,8,13,18,23],
    [4,9,14,19,24],
    [0,6,12,18,24],
    [4,8,12,16,20]
  ];

  for (let line of lines) {
    if (line.every(i => cells[i].classList.contains("marked"))) {
      winGame();
      return;
    }
  }
}

function winGame() {
  messageEl.innerText = "🎉 BINGO! You won 100 coins!";
  coins += 100;
  saveCoins();
}

function newGame() {
  if (coins < 50) {
    messageEl.innerText = "❌ Not enough coins!";
    return;
  }

  coins -= 50;
  messageEl.innerText = "";
  saveCoins();
  createBoard();
}

function saveCoins() {
  localStorage.setItem("coins", coins);
  coinsEl.innerText = coins;
}

createBoard();
