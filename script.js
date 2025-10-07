const boxes = document.querySelectorAll(".box");
let currentPlayer = "X";
let gameActive = true;
const turnIndicator = document.querySelector(".turn-indicator");
const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
function win() {
  for (let i = 0; i < winPatterns.length; i++) {
    const [a, b, c] = winPatterns[i];
    if (
      boxes[a].innerHTML !== "" &&
      boxes[a].innerHTML === boxes[b].innerHTML &&
      boxes[a].innerHTML === boxes[c].innerHTML
    ) {
      return boxes[a].innerHTML;
    }
  }
  return null;
}
function isDraw() {
  for (let i = 0; i < boxes.length; i++) {
    if (boxes[i].innerHTML === "") {
      return false;
    }
  }
  return true;
}
function updateTurnIndicator() {
  if (currentPlayer === "X") {
    turnIndicator.textContent = "Turn: Player 1 (X)";
  } else {
    turnIndicator.textContent = "Turn: Player 2 (O)";
  }
}
updateTurnIndicator();

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (box.innerHTML === "") {
      box.innerHTML = currentPlayer;
      const winner = win();
      if (winner) {
        gameActive = false;
        if (winner === "X") {
          alert("Player 1 (X) wins!");
        } else {
          alert("Player 2 (O) wins!");
        }
        return;
      }
      if (isDraw()) {
        gameActive = false;
        alert("It's a draw!");
        return;
      }
      if (currentPlayer === "X") {
        currentPlayer = "O";
      } else {
        currentPlayer = "X";
      }
      updateTurnIndicator();
      win();
    }
  });
});
