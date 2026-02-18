export default function Cell({ value, onClick, color, row, col }) {
    return (
        <div
            className="cell"
            onClick={onClick}
            data-row={row}
            data-col={col}
        >
            {value && (
                <div
                    className="piece"
                    style={{ backgroundColor: color }}
                />
            )}
        </div>
    );
}
