export default function checkWinner(
    board,
    rows,
    cols,
    winLength
) {

    const directions = [
        [0, 1],
        [1, 0],
        [1, 1],
        [1, -1]
    ];

    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {

            const player = board[row][col];
            if (!player) continue;

            for (let [dx, dy] of directions) {
                let count = 1;

                for (let i = 1; i < winLength; i++) {
                    const newRow = row + dx * i;
                    const newCol = col + dy * i;

                    if (
                        newRow >= 0 &&
                        newRow < rows &&
                        newCol >= 0 &&
                        newCol < cols &&
                        board[newRow][newCol] === player
                    ) {
                        count++;
                    } else {
                        break;
                    }
                }

                if (count === winLength) {
                    return player;
                }
            }
        }
    }

    return null;
}
