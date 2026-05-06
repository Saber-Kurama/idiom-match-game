import React from 'react';
import { Tile } from './Tile';
import type { TileData } from '../hooks/useGameEngine';

interface GameBoardProps {
  tiles: TileData[];
  selectedIds: string[];
  onTileClick: (id: string) => void;
}

export const GameBoard: React.FC<GameBoardProps> = ({ tiles, selectedIds, onTileClick }) => {
  return (
    <div className="game-board">
      {tiles.map((tile) => {
        const selectionIndex = selectedIds.indexOf(tile.id);
        const isSelected = selectionIndex !== -1;
        
        return (
          <Tile 
            key={tile.id} 
            tile={tile} 
            isSelected={isSelected}
            selectionIndex={selectionIndex}
            onClick={onTileClick}
          />
        );
      })}
    </div>
  );
};
