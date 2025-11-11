flipped = false;
const board = document.getElementById("chessboard");
const files = ["a", "b", "c", "d", "e", "f", "g", "h"];
const startPosition ="nrbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
const ruyLopesPosition = "r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 0 1";
const emptyPosition = "8/8/8/8/8/8/8/8 w - - 0 1";
let currentFEN = startPosition;
document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("ruy");

  button.addEventListener("click", () => {
    
    drawPosition(ruyLopesPosition);;
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("start");

  button.addEventListener("click", () => {
    
    drawPosition(startPosition);;
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("clear");

  button.addEventListener("click", () => {
    
    drawPosition(emptyPosition);;
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("flip");

  button.addEventListener("click", () => {
    
    flipped =! flipped;; 
    drawPosition(currentFEN);
  });
});

function fenToArray(fen) {
    
    const piecesString = fen.split(' ')[0].replace(/\//g, '');
    const piecesArrayNums = piecesString.split('');
    const piecesArray = piecesArrayNums.map(piece => {
        if (parseInt(piece)) {
            return [...Array(parseInt(piece)).fill(null)];
        };
        return piece;
      }).flat();
    return piecesArray;
}


//console.log(fenToArray(startPosition));
//console.log(fenToArray(ruyLopesPosition));

drawPosition(startPosition);

function drawPosition(fen) {
    currentFEN = fen;
  board.innerHTML = "";
  const positionArray = fenToArray(fen);
  if (flipped) {
    positionArray.reverse();
  }
  let pointer = 0;

  // Define rank (row) and file (column) draw order based on flip
  const ranks = flipped ? [1, 2, 3, 4, 5, 6, 7, 8] : [8, 7, 6, 5, 4, 3, 2, 1];
  const cols = flipped ? [7, 6, 5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5, 6, 7];

  for (let r of ranks) {
    for (let c of cols) {
      const square = document.createElement("div");
      square.classList.add("square");

      const isDark = (r + c) % 2 === 0;
      if (!flipped){
      square.classList.add(isDark ? "light" : "dark");}
      else {
        square.classList.add(isDark ? "dark" : "light");
      }
      

      // add piece if any
      if (positionArray[pointer] !== null) {
        const piece = document.createElement("div");
        piece.classList.add(itemtoimage(positionArray[pointer]));
        square.appendChild(piece);
      }

      // algebraic notation
      square.dataset.square = `${files[c]}${r}`;
      board.appendChild(square);
      
    pointer++;
    }
  }
}



        

function itemtoimage(item) {
    switch(item) {
        case "r":   return "brook";
        case "n":   return "bknight";
        case "b":   return "bbishop";   
        case "q":   return "bqueen";
        case "k":   return "bking";
        case "p":   return "bpawn";
        case "R":   return "wrook";
        case "N":   return "wknight";
        case "B":   return "wbishop";   
        case "Q":   return "wqueen";
        case "K":   return "wking";
        case "P":   return "wpawn";
        default:    return "";
    }
}
