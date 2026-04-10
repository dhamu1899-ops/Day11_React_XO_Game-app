import React, { useState } from "react";
import "./styles.css";

export default function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);

  const winner = calculateWinner(board);

  function handleClick(index) {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = isXNext ? "X" : "O";

    setBoard(newBoard);
    setIsXNext(!isXNext);
  }

  function renderSquare(index) {
    return (
      <button className="square" onClick={() => handleClick(index)}>
        {board[index]}
      </button>
    );
  }

  function resetGame() {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  }

  let status;
  if (winner) {
    status = "Winner: " + winner;
  } else if (board.every(cell => cell !== null)) {
    status = "Draw!";
  } else {
    status = "Next Player: " + (isXNext ? "X" : "O");
  }

  return (
    <div className="container">
      <h1>Tic-Tac-Toe</h1>
      <div className="status">{status}</div>

      <div className="board">
        {board.map((_, i) => renderSquare(i))}
      </div>

      <button className="reset-btn" onClick={resetGame}>
        Restart
      </button>
    </div>
  );
}

function calculateWinner(board) {
  const lines = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  for (let [a,b,c] of lines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }

  return null;
}