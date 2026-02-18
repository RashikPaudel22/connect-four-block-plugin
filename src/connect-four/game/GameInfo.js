export default function GameInfo({
    currentPlayer,
    winner,
    resetGame,
    playerOneName,
    playerTwoName
}) {

    const currentName =
        currentPlayer === "R"
            ? playerOneName
            : playerTwoName;

    const winnerName =
        winner === "R"
            ? playerOneName
            : playerTwoName;

    return (
        <div className="game-info">
            {winner ? (
                <h3>Winner: {winnerName} 🎉</h3>
            ) : (
                <h3>Turn: {currentName}</h3>
            )}

            <button onClick={resetGame}>Reset</button>
        </div>
    );
}
