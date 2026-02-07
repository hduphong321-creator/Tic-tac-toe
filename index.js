const cells=document.querySelectorAll(".cell");
const statusText=document.querySelector("#statusText");
const restartBtn=document.querySelector("#restartBtn");
const winConditions=[
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];
let options=["", "", "", "", "", "", "", "", ""];
let currentPlayer="O";
let running=false;
const winLines = {
    "0,1,2": { top: 37.5, left: 0, rotate: 0 },
    "3,4,5": { top: 112.5, left: 0, rotate: 0 },
    "6,7,8": { top: 187.5, left: 0, rotate: 0 },
    "0,3,6": { top: 0, left: 37.5, rotate: 90 },
    "1,4,7": { top: 0, left: 112.5, rotate: 90 },
    "2,5,8": { top: 0, left: 187.5, rotate: 90 },
    "0,4,8": { top: 10, left: 10, rotate: 45 },
    "2,4,6": { top: 222, left: 10, rotate: -45 }
};
let winLines1=null;
initializeGame();

function initializeGame(){
    cells.forEach(cell=>cell.addEventListener("click",cellClicked));
    restartBtn.addEventListener("click",restartGame);
    statusText.textContent=`${currentPlayer}'s turn`;
    running=true;
}
function cellClicked(){
    const cellIndex=this.getAttribute("cellIndex");
    if(options[cellIndex]!=""||!running)
    {
        return;
    }
    updateCell(this,cellIndex);
    checkWinner();
}
function updateCell(cell, index){
    options[index]=currentPlayer;
    cell.textContent=currentPlayer;
}
function changePlayer(){
    currentPlayer=(currentPlayer=="O")?"X":"O";
    statusText.textContent=`${currentPlayer}'s turn`;
}
function drawWinLine(arr) {
    const key=arr.join(",");
    const line = document.getElementById("line");
    const p = winLines[key];
    if (!p) return;
    line.style.display = "block";
    line.style.top = p.top + "px";
    line.style.left = p.left + "px";
    line.style.transform = `rotate(${p.rotate}deg)`;
}
function checkWinner(){
    let roundWon=false;
    for(let i=0;i<winConditions.length;i++)
    {
        const condition=winConditions[i];
        const cellA=options[condition[0]];
        const cellB=options[condition[1]];
        const cellC=options[condition[2]];
        if(cellA==""||cellB==""||cellC=="")
        {
            continue;
        }
        if(cellA==cellB && cellB==cellC){
            roundWon=true;
            winLines1 = condition;
            break;
        }
    }
    if(roundWon==true){
        statusText.textContent=`${currentPlayer} wins!`;
        drawWinLine(winLines1);
        running=false;
    }
    else if(!options.includes("")){
        statusText.textContent=`Draw!`;
        running=false;
    }
    else{
        changePlayer();
    }
}
function restartGame(){
    currentPlayer="O";
    options=["", "", "", "", "", "", "", "", ""];
    statusText.textContent=`${currentPlayer}'s turn`;
    cells.forEach(cell=>cell.textContent="");
    running=true;
    const line = document.getElementById("line");
    line.style.display = "none";
    line.style.transform = "rotate(0deg)";
}