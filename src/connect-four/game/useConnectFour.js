import { useState } from "react";
import checkWinner from "./checkWinner.js";

const ROWS = 6;
const COLS = 7;

const createBoard = () =>
    Array(ROWS)
        .fill(null)
        .map(() => Array(COLS).fill(null));

export default function useConnectFour() {
    // Standard Connect Four dimensions
    const rows = 6;
    const cols = 7;
    const winLength = 4;
    const animationSpeed = 500;

    const createBoard = () =>
        Array(rows)
            .fill(null)
            .map(() => Array(cols).fill(null));

    const [board, setBoard] = useState(createBoard());
    const [currentPlayer, setCurrentPlayer] = useState("R");
    const [winner, setWinner] = useState(null);
    const [fallingPiece, setFallingPiece] = useState(null);

    const dropPiece = (colIndex) => {
        if (winner || fallingPiece) return;

        const newBoard = board.map(row => [...row]);
        let targetRow = null;

        for (let row = rows - 1; row >= 0; row--) {
            if (!newBoard[row][colIndex]) {
                targetRow = row;
                break;
            }
        }

        if (targetRow === null) return;

        setFallingPiece({
            col: colIndex,
            row: targetRow,
            player: currentPlayer
        });

        setTimeout(() => {
            newBoard[targetRow][colIndex] = currentPlayer;

            const gameWinner = checkWinner(
                newBoard,
                rows,
                cols,
                winLength
            );

            setBoard(newBoard);
            setFallingPiece(null);

            if (gameWinner) {
                setWinner(gameWinner);
            } else {
                setCurrentPlayer(prev =>
                    prev === "R" ? "Y" : "R"
                );
            }
        }, animationSpeed + (targetRow * 80));
    };

    const resetGame = () => {
        setBoard(createBoard());
        setCurrentPlayer("R");
        setWinner(null);
        setFallingPiece(null);
    };

    return {
        board,
        currentPlayer,
        winner,
        dropPiece,
        resetGame,
        fallingPiece
    };
}
