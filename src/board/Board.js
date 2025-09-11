import {useEffect, useState} from "react";
import Toast from "../utils/Toast";

const ROWS = 10;
const TOTAL_HITS = 17;

export default function Board({name, winner, currentPlayer, onMoveMade, setWinner, fleet}) {
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState('');
    const [toastSeverity, setToastSeverity] = useState('info');
    const myTurn = name !== currentPlayer;
    const [plays, setPlays] = useState([]);
    const FLEET_POSITION = fleet.map(f => f.position).flat();
    const hits = plays.filter(([r, c]) =>
        FLEET_POSITION.some(([fr, fc]) => fr === r && fc === c)
    ).length;
    const playsSet = new Set(plays.map(pos => pos.toString()));
    const sunkShips = fleet.filter(ship =>
        ship.position.every(pos => playsSet.has(pos.toString()))
    );

    function notify(message, severity) {
        setToastMessage(message);
        setToastSeverity(severity);
        setShowToast(true);
    }

    useEffect(() => {
        if (hits === TOTAL_HITS) {
            setWinner(name);
        }
    }, [hits, name, setWinner]);

    let board = [];
    for (let i = 0; i < ROWS; i++) {
        board.push(Array(ROWS).fill(null));
    }

    function cellClick(row, col) {
        if (winner) {
            return;
        }

        if (!myTurn) {
            notify('You must play on the other board', 'info')
            return;
        }

        if (plays.find(([pr, pc]) => pr === row && pc === col)) {
            return;
        }

        const newPlay = [...plays.slice(), [row, col]]
        setPlays(newPlay);
        onMoveMade();
    }

    function parseCellValue(r, c) {
        let fleetPresent = FLEET_POSITION.some(([fr, fc]) => fr === r && fc === c);
        let playPresent = plays.find(([pr, pc]) => pr === r && pc === c);
        return playPresent ? fleetPresent ? 'H' : 'M' : '';
    }

    let squares = [];
    board.forEach((row, r) => {
        squares.push(<div key={r} className="board-row">
            {row.map((col, c) => (
                <div key={`${r}-${c}`} onClick={() => cellClick(r, c)} className="square">
                    {parseCellValue(r, c)}
                </div>
            ))}
        </div>);
    })

    return (
        <div>
            <div className="board-header">
                {name}'s board
            </div>
            <div className="board">
                {squares}
            </div>
            <div className="hits-footer">
                {hits} / {TOTAL_HITS} HITS
            </div>
            <div className="sunk-ships-list">
                {sunkShips.map(ss => (
                    <div key={ss.ship} style={{paddingBottom: '5px'}}>{`Ship ${ss.ship} sunk`}</div>
                ))}
            </div>
            {showToast && (
                <Toast message={toastMessage} severity={toastSeverity} onClose={() => setShowToast(false)}/>
            )}
        </div>
    )
}