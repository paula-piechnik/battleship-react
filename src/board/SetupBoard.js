import {useEffect, useState} from "react";
import Toast from "../utils/Toast";

const ROWS = 10;
const SHIP_SIZES = [
    {name: 'A', len: 5, symbol: 'XXXXX'},
    {name: 'B', len: 4, symbol: 'XXXX'},
    {name: 'C', len: 3, symbol: 'XXX'},
    {name: 'D', len: 3, symbol: 'XXX'},
    {name: 'E', len: 2, symbol: 'XX'}
];

export default function SetupBoard({player, setFleetPosition}) {
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState('');
    const [toastSeverity, setToastSeverity] = useState('info');
    const [positionedShips, setPositionedShips] = useState([]);
    const [shipToPosition, setShipToPosition] = useState(SHIP_SIZES[0]);
    const [previewBoard, setPreviewBoard] = useState([]);
    const [shipOrientation, setShipOrientation] = useState('horizontal');
    const currentShipIndex = SHIP_SIZES.findIndex(s => s.name === shipToPosition.name);
    const allShipsSet = positionedShips.length === SHIP_SIZES.length;

    useEffect(() => {
        setPositionedShips([]);
        setShipToPosition(SHIP_SIZES[0]);
        setPreviewBoard([]);
        setShipOrientation('horizontal');
    }, [player]);

    function notify(message, severity) {
        setToastMessage(message);
        setToastSeverity(severity);
        setShowToast(true);
    }

    let board = [];
    for (let i = 0; i < ROWS; i++) {
        board.push(Array(ROWS).fill(null));
    }

    function removeLastShipPositioned() {
        setPositionedShips(positionedShips.slice(0, -1));
        setShipToPosition(SHIP_SIZES[currentShipIndex - 1])
    }

    function clearShipsPositioned() {
        setPositionedShips([]);
        setShipToPosition(SHIP_SIZES[0]);
    }

    function cellClick(row, col) {
        if (previewBoard.some(([r, c]) => r > 9 || c > 9)) {
            notify('The ship must be entirely on the board', 'error');
            return;
        }

        const overlap = previewBoard.some(([r, c]) =>
            positionedShips.some(ship =>
                ship.position.some(([sr, sc]) => sr === r && sc === c)));

        if (overlap) {
            notify('The ships cannot overlap', 'error');
            return;
        }

        const newPositionedShips = [...positionedShips, {ship: shipToPosition.name, position: previewBoard}]
        setPositionedShips(newPositionedShips);
        placeNextShip();
    }

    function placeNextShip() {
        if (currentShipIndex === SHIP_SIZES.length - 1) {
            return;
        }

        setShipToPosition(SHIP_SIZES[currentShipIndex + 1]);
    }

    function submitBoard() {
        setFleetPosition(positionedShips, player)
    }

    function parseCellValue(row, col) {
        let preview = previewBoard.find(([pr, pc]) => pr === row && pc === col);
        for (const ship of positionedShips) {
            if (ship.position.find(([pr, pc]) => pr === row && pc === col)) {
                return !preview ? ship.ship : 'X';
            }
        }

        return preview ? shipToPosition.name : '';
    }

    function preview(row, col) {
        if (allShipsSet) {
            return;
        }

        let tmpPreviewBoard = [];
        let len = shipToPosition.len;

        for (let i = 0; i < len; i++) {
            let r = shipOrientation === 'horizontal' ? row : row + i;
            let c = shipOrientation === 'horizontal' ? col + i : col;
            tmpPreviewBoard.push([r, c])
        }

        setPreviewBoard(tmpPreviewBoard);
    }

    function clearPreview() {
        setPreviewBoard([]);
    }

    let squares = [];
    board.forEach((row, r) => {
        squares.push(<div key={r} className="board-row" onMouseLeave={clearPreview}>
            {row.map((cell, c) => (
                <div key={`${r}-${c}`} onMouseOver={() => preview(r, c)} onClick={() => cellClick(r, c)} className="square">
                    {parseCellValue(r, c)}
                </div>
            ))}
        </div>);
    })

    return (
        <div>
            <div className="fleet-list">
                {SHIP_SIZES.map((ship, i) => (
                    <div key={`ship-${i}`} style={{textAlign: 'center', opacity: ship.name === shipToPosition.name ? 1 : 0.4}}>
                        <div>{ship.name}</div>
                        <div>{ship.symbol}</div>
                    </div>
                ))}
            </div>
            <div className="ship-orientation">
                <div>
                    Ship orientation:
                </div>
                <div>
                    <input type='radio' id='horizontal' name='ship-orientation' value='horizontal'
                           onChange={(e) => setShipOrientation(e.target.value)}
                           checked={shipOrientation === 'horizontal'}/>
                    <label htmlFor='horizontal'>Horizontal</label>
                </div>
                <div>
                    <input type='radio' id='vertical' name='ship-orientation' value='vertical'
                           onChange={(e) => setShipOrientation(e.target.value)}
                           checked={shipOrientation === 'vertical'}/>
                    <label htmlFor='vertical'>Vertical</label>
                </div>
            </div>
            <div className="board">
                {squares}
            </div>
            <div className="button-menu">
                <button className={`btn-success ${!allShipsSet ? 'disabled' : ''}`}
                        onClick={submitBoard} disabled={!allShipsSet}>
                    Submit
                </button>
                <button className={`btn-warning ${!positionedShips.length ? 'disabled' : ''}`}
                        onClick={removeLastShipPositioned} disabled={!positionedShips.length}>
                    Undo
                </button>
                <button className={`btn-error ${!positionedShips.length ? 'disabled' : ''}`}
                        onClick={clearShipsPositioned} disabled={!positionedShips.length}>
                    Reset
                </button>
            </div>
            {showToast && (
                <Toast message={toastMessage} severity={toastSeverity} onClose={() => setShowToast(false)} />
            )}
        </div>
    )
}