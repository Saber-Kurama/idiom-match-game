import { GameBoard } from './components/GameBoard';
import { ScoreBoard } from './components/ScoreBoard';
import { IdiomToast } from './components/IdiomToast';
import { useGameEngine } from './hooks/useGameEngine';

function App() {
  const {
    tiles,
    selectedIds,
    score,
    level,
    isGameOver,
    recentMatch,
    handleTileClick,
    nextLevel,
    clearRecentMatch
  } = useGameEngine();

  return (
    <div className="app-container">
      <header className="header">
        <h1 className="title">成语消消乐</h1>
        <p className="subtitle">按顺序点击汉字，组成成语即可消除！</p>
      </header>

      <ScoreBoard score={score} level={level} />

      <GameBoard 
        tiles={tiles} 
        selectedIds={selectedIds} 
        onTileClick={handleTileClick} 
      />

      <IdiomToast idiom={recentMatch} onClose={clearRecentMatch} />

      {isGameOver && (
        <div className="win-overlay">
          <h2 className="win-title">太棒了！过关！</h2>
          <button className="button-primary" onClick={nextLevel}>
            下一关
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
