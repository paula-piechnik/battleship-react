import { useState } from 'react';
import GameView from './gameView/GameView';

const GAME_MODES = [
    {id: 0, name: 'Player vs. Player'},
    {id: 1, name: 'Player vs. Computer'}
]

function StartGame({onGameModeSelected}) {
    function selectGameMode(mode) {
        onGameModeSelected(mode)
    }

    return (
        <div className="main-page">
            <div className="content">
                <div className="title">
                    BATTLESHIP
                </div>
                <div className="main-button-container">
                    {GAME_MODES.map(mode => (
                        <button key={mode.id} disabled={mode.id} className={`btn-primary ${mode.id ? 'disabled' : ''}`} onClick={() => selectGameMode(mode)}>
                            {mode.name}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default function App() {
    const [gameMode, setGameMode] = useState(null);
    function selectGameMode(mode) {
        setGameMode(mode);
    }

    return gameMode ? <GameView gameMode={gameMode} setGameMode={selectGameMode}/> : <StartGame onGameModeSelected={selectGameMode}/>
}
