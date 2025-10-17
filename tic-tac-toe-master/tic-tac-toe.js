document.addEventListener("DOMContentLoaded", () => {
    const squares = document.querySelectorAll("#board div");
    const status = document.getElementById("status");
    const newGameButton = document.querySelector(".btn");
    let currentPlayer = "X";
    let gameState = Array(9).fill(null);

    const winningCombos =[
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [0,4,8],
        [2,4,6]
    ];
    function checkWinner(){
        for (let combo of winningCombos){
            const [a,b,c] = combo;
            if (gameState[a] && gameState[a] == gameState[b] && gameState[b] == gameState[c] && gameState[c]){
                status.textContent = `Congratulations! ${gameState[a]} is the winner!`;
                status.classList.add("you-won");
                return true;
            }
        }
        return false;
    }
    squares.forEach((square, index) => {
        square.classList.add("square");

        square.addEventListener("click", () => {
            if (!gameState[index] && !checkWinner()) {
                square.textContent = currentPlayer;
                square.classList.add(currentPlayer);

                gameState[index] = currentPlayer;
                if(!checkWinner()){
                    currentPlayer = currentPlayer == "X"?"O":"X";
                }
            }
        });
        square.addEventListener("mouseover", () => {
            square.classList.add("hover");
        });
        square.addEventListener("mouseout", () => {
            square.classList.remove("hover");
        });
    });

    newGameButton.addEventListener("click", ()=>{
        gameState.fill(null);
        currentPlayer = "X";
        squares.forEach(square =>{
            square.textContent = "";
            square.classList.remove("X","O");
        });
        status.textContent = "Move your mouse over a square and click to play and X or an O.";
        status.classList.remove("you-won");
    })
});
