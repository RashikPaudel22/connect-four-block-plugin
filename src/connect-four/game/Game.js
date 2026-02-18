import Board from "./board";
import GameInfo from "./GameInfo";
import useConnectFour from "./useConnectFour";

export default function Game({
    title,
    playerOneName = "Player 1",
    playerTwoName = "Player 2",
    playerOneColor = "#ff0000",
    playerTwoColor = "#ffff00"
}) {
    const {
        board,
        currentPlayer,
        winner,
        dropPiece,
        resetGame,
        fallingPiece
    } = useConnectFour();

    return (
        <div className="connect-four-app">
            {title && <h2>{title}</h2>}

            <GameInfo
                currentPlayer={currentPlayer}
                winner={winner}
                resetGame={resetGame}
                playerOneName={playerOneName}
                playerTwoName={playerTwoName}
            />

            <Board
                board={board}
                dropPiece={dropPiece}
                fallingPiece={fallingPiece}
                playerOneColor={playerOneColor}
                playerTwoColor={playerTwoColor}
            />
        </div>
    );
}
