let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector(".reset");
let newGameBtn = document.querySelector(".new-game");
let currentPlayerDisplay = document.createElement("div");
let winnerDisplay = document.createElement("div");
let winnerOverlay = document.getElementById("winnerOverlay");
let winnerPlayerDisplay = document.getElementById("winnerPlayer");
let gameContainer = document.querySelector(".container");
let buttonContainer = document.querySelector(".button-container");
let title = document.querySelector("h1");

let turnO = true;
let gameActive = true;

const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];


document.body.insertBefore(currentPlayerDisplay, document.querySelector(".container"));
document.body.insertBefore(winnerDisplay, document.querySelector(".button-container"));

currentPlayerDisplay.style.fontSize = "1.5rem";
currentPlayerDisplay.style.margin = "1rem 0";
currentPlayerDisplay.style.fontWeight = "bold";
winnerDisplay.style.fontSize = "2rem";
winnerDisplay.style.margin = "1rem 0";
winnerDisplay.style.fontWeight = "bold";
winnerDisplay.style.color = "rgba(98, 28, 128, 1)";

updateCurrentPlayerDisplay();

boxes.forEach((box, index) => {
    box.addEventListener("click", () => {
        if (!gameActive || box.innerText !== "") return;
        
        console.log("box was clicked");
        if (turnO) {
            box.innerText = "O";
            box.style.color = "rgba(105, 142, 26, 1)";
            turnO = false;
            
        } else {
            box.innerText = "X";
            box.style.color = "rgb(220, 53, 69)"; 
            turnO = true;
        }
        box.disabled = true;
        updateCurrentPlayerDisplay();
        checkWin();
    });
});

function updateCurrentPlayerDisplay() {
    currentPlayerDisplay.innerText = `Current Player: ${turnO ? "O" : "X"}`;
    currentPlayerDisplay.style.color = turnO ? "rgb(40, 167, 69)" : "rgb(220, 53, 69)";
}

function checkWin() {
    for (let pattern of winPatterns) {
        let [a, b, c] = pattern;
        if (boxes[a].innerText && boxes[a].innerText === boxes[b].innerText && boxes[a].innerText === boxes[c].innerText) {
            gameActive = false;
            showWinnerScreen(boxes[a].innerText);
            return;
        }
    }

    // Check for draw
    if ([...boxes].every(box => box.innerText !== "")) {
        gameActive = false;
        showDrawScreen();
    }
}

function showWinnerScreen(winner) {
    // Hide game elements
    gameContainer.style.display = "none";
    buttonContainer.style.display = "none";
    title.style.display = "none";
    currentPlayerDisplay.style.display = "none";
    winnerDisplay.style.display = "none";

    // Show winner overlay
    winnerOverlay.style.display = "flex";
    winnerPlayerDisplay.innerText = winner;
    winnerPlayerDisplay.style.color = winner === "O" ? "rgb(40, 167, 69)" : "rgb(220, 53, 69)";
}

function showDrawScreen() {
    // Hide game elements
    gameContainer.style.display = "none";
    buttonContainer.style.display = "none";
    title.style.display = "none";
    currentPlayerDisplay.style.display = "none";
    winnerDisplay.style.display = "none";

    // Show draw overlay
    winnerOverlay.style.display = "flex";
    winnerPlayerDisplay.innerText = "🤝";
    winnerPlayerDisplay.style.color = "rgb(255, 193, 7)";
    winnerPlayerDisplay.style.fontSize = "6rem";
}

function resetGame() {
    boxes.forEach(box => {
        box.innerText = "";
        box.disabled = false;
    });
    turnO = true;
    gameActive = true;
    winnerDisplay.innerText = "";
    updateCurrentPlayerDisplay();
}

function newGame() {
    resetGame();
}

function playAgain() {
    // Hide winner overlay
    winnerOverlay.style.display = "none";

    // Show game elements
    gameContainer.style.display = "block";
    buttonContainer.style.display = "flex";
    title.style.display = "block";
    currentPlayerDisplay.style.display = "block";
    winnerDisplay.style.display = "block";

    // Reset game
    resetGame();
}

resetBtn.addEventListener("click", resetGame);
newGameBtn.addEventListener("click", newGame);
