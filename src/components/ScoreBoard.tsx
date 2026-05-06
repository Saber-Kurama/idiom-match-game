import React from 'react';

interface ScoreBoardProps {
  score: number;
  level: number;
}

export const ScoreBoard: React.FC<ScoreBoardProps> = ({ score, level }) => {
  return (
    <div className="scoreboard">
      <div className="score-item">
        <span className="score-label">当前关卡</span>
        <span className="score-value">{level}</span>
      </div>
      <div className="score-item">
        <span className="score-label">游戏积分</span>
        <span className="score-value">{score}</span>
      </div>
    </div>
  );
};
