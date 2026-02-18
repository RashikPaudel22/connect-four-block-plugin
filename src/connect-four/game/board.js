import { useEffect, useState, useRef } from "react";
import Cell from "./Cell";

export default function Board({
    board,
    dropPiece,
    fallingPiece,
    playerOneColor,
    playerTwoColor
}) {

    const [animatePiece, setAnimatePiece] = useState(null);
    const boardRef = useRef(null);

    useEffect(() => {
        if (fallingPiece) {
            const { row, col } = fallingPiece;
            const targetCell = boardRef.current?.querySelector(`[data-row="${row}"][data-col="${col}"]`);

            if (targetCell) {
                const boardRect = boardRef.current.getBoundingClientRect();
                const cellRect = targetCell.getBoundingClientRect();

                // Calculate positions relative to board wrapper
                const left = cellRect.left - boardRect.left;
                const top = cellRect.top - boardRect.top;

                // Start position (above the board)
                const startTop = -cellRect.height - 20; // Start slightly above the board

                setAnimatePiece({
                    ...fallingPiece,
                    startFall: false,
                    style: {
                        left: `${left}px`,
                        top: `${startTop}px`,
                        width: `${cellRect.width}px`,
                        height: `${cellRect.height}px`,
                    },
                    targetTop: top
                });

                // Trigger animation in next frame
                requestAnimationFrame(() => {
                    requestAnimationFrame(() => {
                        setAnimatePiece(prev => prev ? ({ ...prev, startFall: true }) : null);
                    });
                });
            }
        } else {
            setAnimatePiece(null);
        }
    }, [fallingPiece]);

    return (
        <div className="board-wrapper" ref={boardRef} style={{ position: "relative" }}>
            {animatePiece && animatePiece.style && (
                <div
                    style={{
                        position: "absolute",
                        borderRadius: "50%",
                        backgroundColor:
                            animatePiece.player === "R"
                                ? playerOneColor
                                : playerTwoColor,

                        ...animatePiece.style,

                        transform: animatePiece.startFall
                            ? `translateY(${animatePiece.targetTop - parseFloat(animatePiece.style.top)}px)`
                            : "translateY(0)",

                        transition: animatePiece.startFall
                            ? `transform ${0.5 + animatePiece.row * 0.05}s ease-in`
                            : "none",

                        zIndex: 10,
                        pointerEvents: "none",
                        // Adjust inner piece size to match the CSS one
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <div style={{
                        width: '85%',
                        height: '85%',
                        borderRadius: '50%',
                        backgroundColor: animatePiece.player === "R" ? playerOneColor : playerTwoColor,
                        boxShadow: 'inset 0 -4px 6px rgba(0,0,0,0.2)'
                    }} />
                </div>
            )}

            <div className="board">
                {board.map((row, rowIndex) =>
                    row.map((cell, colIndex) => (
                        <Cell
                            key={`${rowIndex}-${colIndex}`}
                            row={rowIndex}
                            col={colIndex}
                            value={cell}
                            onClick={() => dropPiece(colIndex)}
                            color={
                                cell === "R"
                                    ? playerOneColor
                                    : cell === "Y"
                                        ? playerTwoColor
                                        : undefined
                            }
                        />
                    ))
                )}
            </div>
        </div>
    );
}
