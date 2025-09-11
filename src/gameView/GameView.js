import {useState} from 'react';
import Board from "../board/Board";
import SetupBoard from "../board/SetupBoard";
import Toast from "../utils/Toast";

function GameBoards({mode}) {
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState('');
    const [toastSeverity, setToastSeverity] = useState('info');
    const [board1, setBoard1] = useState(null);
    const [board2, setBoard2] = useState(null);
    const [winner, setWinner] = useState(null);
    const [currentPlayer, setCurrentPlayer] = useState('Player 1');
    const secondPlayer = mode.id ? 'Computer' : 'Player 2';

    function notify(message, severity) {
        setToastMessage(message);
        setToastSeverity(severity);
        setShowToast(true);
    }

    const handleMove = () => {
        setCurrentPlayer((player) => (player === 'Player 1' ? secondPlayer : 'Player 1'));
    };

    function setFleetPositionFor(fleet, player) {
        player === 'Player 1' ? setBoard1(fleet) : setBoard2(fleet);
        notify(`${player}'s fleet has been set!`, 'success');
        handleMove();
    }

    function updateWinner(name) {
        setWinner(name);
        notify(`${winner} WON!`)
    }

    return (
        <div>
            <div className="winner">
                {board1  && board2 ? (winner ? `${winner} WINS!` : `${currentPlayer}'s turn`) :
                    (`Fleet positioning - ${currentPlayer}`)}
            </div>
            <div className="game">
                {board1 && board2 ? (
                    <>
                        <Board name="Player 1" fleet={board1} winner={winner} currentPlayer={currentPlayer} onMoveMade={handleMove} setWinner={updateWinner}/>
                        <Board name={secondPlayer} fleet={board2} winner={winner} currentPlayer={currentPlayer} onMoveMade={handleMove} setWinner={updateWinner}/>
                    </>
                ) : (
                    <SetupBoard player={currentPlayer} setFleetPosition={setFleetPositionFor}/>
                )}
            </div>
            {showToast && (
                <Toast message={toastMessage} severity={toastSeverity} onClose={() => setShowToast(false)}/>
            )}
        </div>
    )
}

export default function GameView({gameMode, setGameMode}) {
    function goBack() {
        setGameMode(null);
    }

    return (
        <div>
            <div className="back-button">
                <button className="btn-secondary" onClick={goBack}>
                    Exit game
                </button>
            </div>
            <div style={{padding: 10}}>
                <GameBoards mode={gameMode}/>
            </div>
        </div>
    )
}