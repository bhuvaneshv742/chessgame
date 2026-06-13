const board = document.getElementById("board");

let selectedPiece = null;

const pieces = [
    ["♜","♞","♝","♛","♚","♝","♞","♜"],
    ["♟","♟","♟","♟","♟","♟","♟","♟"],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["♙","♙","♙","♙","♙","♙","♙","♙"],
    ["♖","♘","♗","♕","♔","♗","♘","♖"]
];

function createBoard() {
    board.innerHTML = "";

    for(let row = 0; row < 8; row++) {
        for(let col = 0; col < 8; col++) {

            const square = document.createElement("div");

            square.classList.add("square");

            if((row + col) % 2 === 0){
                square.classList.add("light");
            } else {
                square.classList.add("dark");
            }

            square.dataset.row = row;
            square.dataset.col = col;

            square.textContent = pieces[row][col];

            square.addEventListener("click", movePiece);

            board.appendChild(square);
        }
    }
}

function movePiece(event){

    const row = Number(event.target.dataset.row);
    const col = Number(event.target.dataset.col);

    if(selectedPiece === null){

        if(pieces[row][col] !== ""){
            selectedPiece = {row, col};
            event.target.classList.add("selected");
        }

    } else {

        pieces[row][col] =
            pieces[selectedPiece.row][selectedPiece.col];

        pieces[selectedPiece.row][selectedPiece.col] = "";

        selectedPiece = null;

        createBoard();
    }
}

createBoard();